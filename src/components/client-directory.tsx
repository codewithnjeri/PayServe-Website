"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { clientGroups, clients } from "@/content/clients";
import { cx } from "./ui";

/* Searchable list of every client and project in the portfolio. */
export function ClientDirectory() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const q = query.trim().toLowerCase();
  const list = clients.filter(
    (c) =>
      (group === "All" || c.group === group) &&
      (!q || [c.name, c.place, c.services, c.detail].some((v) => v?.toLowerCase().includes(q))),
  );

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block w-full lg:max-w-sm">
          <span className="sr-only">Search clients and projects</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, area or service"
            className="min-h-12 w-full rounded-full border border-line bg-white pl-12 pr-5 text-ink placeholder:text-muted focus:border-navy-800 focus:outline-none"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by service">
          {["All", ...clientGroups].map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={cx(
                "min-h-10 rounded-full border px-4 text-sm font-semibold transition-colors",
                group === g ? "border-navy-900 bg-navy-900 text-white" : "border-line bg-white text-ink hover:border-navy-800",
              )}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-white shadow-card">
        <table className="w-full text-left">
          <thead className="bg-navy-900 text-sm text-white">
            <tr>
              <th scope="col" className="px-5 py-4 font-semibold">Client or project</th>
              <th scope="col" className="hidden px-5 py-4 font-semibold md:table-cell">Area</th>
              <th scope="col" className="px-5 py-4 font-semibold">PayServe service</th>
            </tr>
          </thead>
          <tbody>
            {list.map((c) => (
              <tr key={c.name} className="border-t border-line align-top">
                <td className="px-5 py-4">
                  <Link href={`/stories/${c.story}`} className="font-bold text-navy-800 underline decoration-navy-800/40 underline-offset-4 hover:decoration-current">{c.name}</Link>
                  {c.place && <span className="mt-0.5 block text-sm text-muted md:hidden">{c.place}</span>}
                </td>
                <td className="hidden px-5 py-4 text-body md:table-cell">{c.place ?? "–"}</td>
                <td className="px-5 py-4 text-body">
                  {c.services}
                  {c.detail && <span className="mt-0.5 block text-sm font-semibold text-navy-800">{c.detail}</span>}
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr className="border-t border-line">
                <td colSpan={3} className="px-5 py-10 text-center text-body">No client or project matches that search.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        Showing {list.length} of {clients.length} clients and projects. Meter figures describe the recorded project scope.
      </p>
    </div>
  );
}
