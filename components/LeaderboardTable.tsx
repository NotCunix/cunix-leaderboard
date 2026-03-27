"use client";

import { useMemo, useState } from "react";

import { formatCurrency, formatInteger, type LeaderboardEntry } from "@/lib/data";

type SortKey = keyof Pick<
  LeaderboardEntry,
  "username" | "wager" | "ftd" | "deposits" | "ggr" | "earnings"
>;

type SortDirection = "asc" | "desc";

type LeaderboardTableProps = {
  entries: LeaderboardEntry[];
};

const columns: Array<{ key: SortKey; label: string }> = [
  { key: "username", label: "Username" },
  { key: "wager", label: "Total Wager" },
  { key: "ftd", label: "FTD" },
  { key: "deposits", label: "Deposits" },
  { key: "ggr", label: "GGR" },
  { key: "earnings", label: "Earnings" },
];

export function LeaderboardTable({ entries }: LeaderboardTableProps) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("wager");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const filteredEntries = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return entries
      .filter((entry) =>
        normalized ? entry.username.toLowerCase().includes(normalized) : true,
      )
      .sort((entryA, entryB) => {
        const valueA = entryA[sortKey];
        const valueB = entryB[sortKey];
        const direction = sortDirection === "asc" ? 1 : -1;

        if (typeof valueA === "string" && typeof valueB === "string") {
          return valueA.localeCompare(valueB) * direction;
        }

        return ((valueA as number) - (valueB as number)) * direction;
      })
      .map((entry, index) => ({
        ...entry,
        displayRank: index + 1,
      }));
  }, [entries, query, sortDirection, sortKey]);

  const handleSort = (nextKey: SortKey) => {
    if (sortKey === nextKey) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }

    setSortKey(nextKey);
    setSortDirection(nextKey === "username" ? "asc" : "desc");
  };

  return (
    <section aria-labelledby="leaderboard-table" className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
            Leaderboard
          </p>
          <h2 id="leaderboard-table" className="text-3xl font-black tracking-tight">
            Sort, search, and compare every performer
          </h2>
        </div>

        <label className="flex w-full max-w-sm flex-col gap-2 text-sm font-bold text-[var(--muted-foreground)]">
          Search users
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search username"
            aria-label="Search leaderboard users"
            className="rounded-2xl border bg-white/70 px-4 py-3 text-base text-[var(--foreground)] outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:bg-white/5"
          />
        </label>
      </div>

      <div className="hidden overflow-hidden rounded-[1.75rem] border lg:block">
        <table className="min-w-full border-collapse">
          <thead className="bg-primary text-left text-xs font-bold uppercase tracking-[0.24em] text-white">
            <tr>
              <th className="px-4 py-4">Rank</th>
              {columns.map((column) => (
                <th key={column.key} className="px-4 py-4">
                  <button
                    type="button"
                    onClick={() => handleSort(column.key)}
                    className="inline-flex items-center gap-2"
                  >
                    {column.label}
                    <span aria-hidden="true">
                      {sortKey === column.key
                        ? sortDirection === "asc"
                          ? "↑"
                          : "↓"
                        : "↕"}
                    </span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredEntries.map((entry) => (
              <tr
                key={entry.id}
                className={`border-t bg-white/60 transition hover:bg-white/85 dark:bg-white/5 dark:hover:bg-white/10 ${
                  entry.displayRank <= 3 ? "bg-primary/8" : ""
                }`}
              >
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-black ${
                      entry.displayRank === 1
                        ? "bg-[#f0c95f] text-[#3d2a00]"
                        : entry.displayRank === 2
                          ? "bg-[#cdd5df] text-[#1d2a39]"
                          : entry.displayRank === 3
                            ? "bg-[#d9a46d] text-[#4f2500]"
                            : "bg-[var(--muted)]"
                    }`}
                  >
                    {entry.displayRank}
                  </span>
                </td>
                <td className="px-4 py-4 font-black">{entry.username}</td>
                <td className="px-4 py-4">{formatCurrency(entry.wager)}</td>
                <td className="px-4 py-4">{formatInteger(entry.ftd)}</td>
                <td className="px-4 py-4">{formatInteger(entry.deposits)}</td>
                <td className="px-4 py-4">{formatCurrency(entry.ggr)}</td>
                <td className="px-4 py-4 font-black text-primary">
                  {formatCurrency(entry.earnings)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 lg:hidden">
        {filteredEntries.map((entry) => (
          <article key={entry.id} className="glass-card p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-black text-white">
                  #{entry.displayRank}
                </span>
                <div>
                  <h3 className="text-lg font-black">{entry.username}</h3>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    Earnings {formatCurrency(entry.earnings)}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {entry.displayRank <= 3 ? "Top 3" : "Active"}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-white/60 p-3 dark:bg-white/5">
                <p className="text-[var(--muted-foreground)]">Wager</p>
                <p className="mt-2 font-black">{formatCurrency(entry.wager)}</p>
              </div>
              <div className="rounded-2xl bg-white/60 p-3 dark:bg-white/5">
                <p className="text-[var(--muted-foreground)]">FTD</p>
                <p className="mt-2 font-black">{formatInteger(entry.ftd)}</p>
              </div>
              <div className="rounded-2xl bg-white/60 p-3 dark:bg-white/5">
                <p className="text-[var(--muted-foreground)]">Deposits</p>
                <p className="mt-2 font-black">{formatInteger(entry.deposits)}</p>
              </div>
              <div className="rounded-2xl bg-white/60 p-3 dark:bg-white/5">
                <p className="text-[var(--muted-foreground)]">GGR</p>
                <p className="mt-2 font-black">{formatCurrency(entry.ggr)}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
