import "server-only";
import { Pool } from "pg";

// Support tickets live in Postgres (DATABASE_URL). Works with any Postgres: Neon on Vercel,
// or a database on PayServe's own servers. The tables are created on first use.

export type TicketStatus = "open" | "solved";

export type Ticket = {
  id: number;
  ref: string;
  createdAt: Date;
  issue: string;
  urgent: boolean;
  name: string;
  phone: string;
  email: string | null;
  company: string | null;
  status: TicketStatus;
  solvedAt: Date | null;
  solvedBy: string | null;
  files: { id: number; filename: string }[];
};

export type NewTicket = {
  ref: string;
  issue: string;
  urgent: boolean;
  name: string;
  phone: string;
  email: string;
  company: string;
  files: { filename: string; contentType: string; data: Buffer }[];
};

export const ticketsDbConfigured = () => Boolean(process.env.DATABASE_URL);

const globalForPool = globalThis as unknown as { ticketsPool?: Pool; ticketsSchema?: Promise<void> };

function pool() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  globalForPool.ticketsPool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    // Hosted databases (Neon and most clouds) need TLS; set DATABASE_SSL=false for a local database.
    ssl: process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: false },
  });
  return globalForPool.ticketsPool;
}

async function db() {
  const p = pool();
  globalForPool.ticketsSchema ??= p
    .query(`
      CREATE TABLE IF NOT EXISTS support_tickets (
        id          SERIAL PRIMARY KEY,
        ref         TEXT NOT NULL UNIQUE,
        created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
        issue       TEXT NOT NULL,
        urgent      BOOLEAN NOT NULL DEFAULT false,
        name        TEXT NOT NULL,
        phone       TEXT NOT NULL,
        email       TEXT,
        company     TEXT,
        status      TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'solved')),
        solved_at   TIMESTAMPTZ,
        solved_by   TEXT
      );
      CREATE INDEX IF NOT EXISTS support_tickets_status_idx ON support_tickets (status, created_at DESC);
      CREATE TABLE IF NOT EXISTS support_ticket_files (
        id            SERIAL PRIMARY KEY,
        ticket_id     INTEGER NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
        filename      TEXT NOT NULL,
        content_type  TEXT NOT NULL,
        data          BYTEA NOT NULL
      );
      CREATE INDEX IF NOT EXISTS support_ticket_files_ticket_idx ON support_ticket_files (ticket_id);
    `)
    .then(() => undefined)
    .catch((err) => {
      globalForPool.ticketsSchema = undefined; // try again on the next request
      throw err;
    });
  await globalForPool.ticketsSchema;
  return p;
}

export async function saveTicket(t: NewTicket) {
  const client = await (await db()).connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query<{ id: number }>(
      `INSERT INTO support_tickets (ref, issue, urgent, name, phone, email, company)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
      [t.ref, t.issue, t.urgent, t.name, t.phone, t.email || null, t.company || null],
    );
    for (const f of t.files) {
      await client.query(
        "INSERT INTO support_ticket_files (ticket_id, filename, content_type, data) VALUES ($1, $2, $3, $4)",
        [rows[0].id, f.filename, f.contentType, f.data],
      );
    }
    await client.query("COMMIT");
    return rows[0].id;
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

type Row = {
  id: number; ref: string; created_at: Date; issue: string; urgent: boolean; name: string; phone: string;
  email: string | null; company: string | null; status: TicketStatus; solved_at: Date | null; solved_by: string | null;
  files: { id: number; filename: string }[] | null;
};

export async function listTickets(filter: TicketStatus | "all", search = "") {
  const q = search.trim();
  const { rows } = await (await db()).query<Row>(
    `SELECT t.*, COALESCE(
         (SELECT json_agg(json_build_object('id', f.id, 'filename', f.filename) ORDER BY f.id)
            FROM support_ticket_files f WHERE f.ticket_id = t.id), '[]') AS files
       FROM support_tickets t
      WHERE ($1 = 'all' OR t.status = $1)
        AND ($2 = '' OR t.ref ILIKE '%' || $2 || '%' OR t.issue ILIKE '%' || $2 || '%' OR t.name ILIKE '%' || $2 || '%'
             OR t.phone ILIKE '%' || $2 || '%' OR COALESCE(t.company, '') ILIKE '%' || $2 || '%')
      ORDER BY (t.status = 'open') DESC, (t.status = 'open' AND t.urgent) DESC, t.created_at DESC
      LIMIT 200`,
    [filter, q],
  );
  return rows.map<Ticket>((r) => ({
    id: r.id, ref: r.ref, createdAt: r.created_at, issue: r.issue, urgent: r.urgent, name: r.name, phone: r.phone,
    email: r.email, company: r.company, status: r.status, solvedAt: r.solved_at, solvedBy: r.solved_by, files: r.files ?? [],
  }));
}

export async function ticketCounts() {
  const { rows } = await (await db()).query<{ status: TicketStatus; n: string }>(
    "SELECT status, count(*) AS n FROM support_tickets GROUP BY status",
  );
  const open = Number(rows.find((r) => r.status === "open")?.n ?? 0);
  const solved = Number(rows.find((r) => r.status === "solved")?.n ?? 0);
  return { open, solved, all: open + solved };
}

export async function setTicketStatus(id: number, status: TicketStatus, by: string) {
  await (await db()).query(
    status === "solved"
      ? "UPDATE support_tickets SET status = 'solved', solved_at = now(), solved_by = $2 WHERE id = $1"
      : "UPDATE support_tickets SET status = 'open', solved_at = NULL, solved_by = NULL WHERE id = $1 AND $2::text IS NOT NULL",
    [id, by],
  );
}

export async function getTicketFile(id: number) {
  const { rows } = await (await db()).query<{ filename: string; content_type: string; data: Buffer }>(
    "SELECT filename, content_type, data FROM support_ticket_files WHERE id = $1",
    [id],
  );
  return rows[0] ?? null;
}
