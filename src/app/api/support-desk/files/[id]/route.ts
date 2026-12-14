import { currentAgent } from "@/lib/support-auth";
import { getTicketFile } from "@/lib/tickets-db";

// A ticket screenshot, for signed-in support staff only.
export async function GET(_req: Request, ctx: RouteContext<"/api/support-desk/files/[id]">) {
  if (!(await currentAgent())) return new Response("Sign in to the support desk first.", { status: 401 });
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id) || id <= 0) return new Response("Not found", { status: 404 });
  const file = await getTicketFile(id);
  if (!file) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(file.data), {
    headers: {
      "Content-Type": file.content_type,
      "Content-Disposition": `inline; filename="${file.filename.replace(/[^\w.\- ]/g, "_")}"`,
      "Cache-Control": "private, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
