"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Gamepad2, MapPin, Mountain, Search } from "lucide-react";
import { projectGroups, publicProjects, type ProjectGroup } from "@/data/publicProjects";

const icons = { trails: Mountain, walks: MapPin, games: Gamepad2 };
const groups = Object.keys(projectGroups) as ProjectGroup[];
type Group = ProjectGroup | "all";

function address(group: Group, query: string) {
  return "#" + group + (query ? "?" + new URLSearchParams({ q: query }) : "");
}

export function ProjectExplorer() {
  const [group, setGroup] = useState<Group>("all");
  const [query, setQuery] = useState("");
  useEffect(() => {
    function restore() {
      const [key, params] = location.hash.slice(1).split("?");
      setGroup(groups.find((id) => id === key) ?? "all");
      setQuery(new URLSearchParams(params).get("q") ?? "");
    }
    restore();
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, []);

  function update(next: Group, value: string) {
    history.replaceState(history.state, "", address(next, value));
    setQuery(value);
    setGroup(next);
  }

  const term = query.trim().toLowerCase();
  const results = publicProjects.filter((p) =>
    (group === "all" || p.group === group) &&
    [p.name, p.summary, projectGroups[p.group]].join(" ").toLowerCase().includes(term),
  );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="프로젝트 분류" className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap">
          {(["all", ...groups] as Group[]).map((id) => (
            <a key={id} href={address(id, query)} aria-current={id === group ? "true" : undefined}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-3 type-small font-medium hover:border-accent aria-current:bg-primary aria-current:text-primary-foreground">
              {id === "all" ? "전체" : projectGroups[id]}
            </a>
          ))}
        </nav>
        <label className="flex min-h-11 w-full items-center gap-2 rounded-md border border-input px-3 focus-within:ring-2 focus-within:ring-ring sm:w-72">
          <Search size={18} aria-hidden className="text-muted-foreground" />
          <input aria-label="공개 프로젝트 검색" name="search" type="search" autoComplete="off"
            className="min-w-0 flex-1 bg-transparent py-2 text-base placeholder:text-muted-foreground"
            placeholder="지역이나 게임 이름 검색…" value={query} onChange={(e) => update(group, e.target.value)} />
        </label>
      </div>
      <div className="my-3 flex min-h-11 items-center gap-5 type-small">
        <p role="status" className="text-muted-foreground">{results.length ? `${results.length}개 프로젝트` : "일치하는 프로젝트가 없습니다."}</p>
        {(query || group !== "all") && <button type="button" className="min-h-11 shrink-0 underline underline-offset-4" onClick={() => update("all", "")}>초기화</button>}
      </div>
      {groups.map((id) => {
        const items = results.filter((p) => p.group === id);
        if (!items.length) return null;
        const Icon = icons[id];
        return (
          <section key={id} className="mb-10">
            <h2 className="mb-4 flex items-center gap-2 type-h4"><Icon size={21} aria-hidden className="text-accent" />{projectGroups[id]}</h2>
            <ul className={id === "trails" ? "" : "grid gap-3 sm:grid-cols-2 lg:grid-cols-3"}>
              {items.map((p) => (
                <li key={p.slug}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer"
                    className="group flex h-full justify-between gap-4 rounded-lg border border-border bg-card p-5 transition-colors hover:border-accent hover:bg-surface-elevated">
                    <div>
                      <h3 className="font-semibold">{id === "trails" ? "전국 596개 길 둘러보기" : p.name}<span className="sr-only"> (새 창)</span></h3>
                      <p className="mt-2 type-small text-muted-foreground">{p.summary}</p>
                    </div>
                    <ArrowUpRight aria-hidden size={19} className="shrink-0 text-muted-foreground group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
