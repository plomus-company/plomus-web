"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Quote, Sparkles, X } from "lucide-react";
import type { Character } from "@/data/characters";
import { cn } from "@/lib/utils";

function CharacterImage({
  character,
  sizes,
  priority,
  className,
}: {
  character: Character;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!character.image) return null;
  return (
    <Image
      src={character.image}
      alt={`${character.name} · ${character.concept}`}
      fill
      sizes={sizes}
      priority={priority}
      className={cn(
        character.wide ? "object-cover object-center" : "object-cover object-top",
        className,
      )}
    />
  );
}

function Keywords({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="성격">
      {items.filter(Boolean).map((k) => (
        <li
          key={k}
          className="rounded-full border border-border bg-muted/50 px-2.5 py-0.5 text-xs text-secondary-foreground"
        >
          {k}
        </li>
      ))}
    </ul>
  );
}

function CharacterDialog({
  character,
  dialogRef,
  onClose,
}: {
  character: Character | null;
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  onClose: () => void;
}) {
  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialogRef.current?.close();
      }}
      aria-labelledby="character-dialog-title"
      className="m-auto w-[min(960px,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[14px] border border-border bg-card p-0 text-foreground shadow-[0_12px_32px_-8px_rgb(0_0_0/0.5)] backdrop:bg-[hsl(220_40%_4%/0.75)]"
    >
      {character ? (
        <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="relative aspect-[4/5] bg-[hsl(36_30%_90%)] md:aspect-auto md:min-h-[560px]">
            <CharacterImage
              character={character}
              sizes="(min-width: 768px) 400px, 100vw"
            />
          </div>
          <div className="relative p-6 lg:p-8">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted/60 hover:text-foreground"
              aria-label="닫기"
            >
              <X size={20} strokeWidth={1.5} aria-hidden />
            </button>
            <p className="text-xs font-medium tracking-[0.02em] text-muted-foreground">
              {character.group} · {character.concept}
            </p>
            <h3
              id="character-dialog-title"
              className="mt-2 text-3xl font-bold text-foreground"
            >
              {character.name}
            </h3>
            <p className="mt-4 text-base leading-7 text-secondary-foreground">
              {character.logline}
            </p>
            <div className="mt-4">
              <Keywords items={character.keywords} />
            </div>

            {character.phrase ? (
              <p className="mt-6 flex items-start gap-2 rounded-lg border border-border bg-background/60 px-4 py-3 text-sm leading-6 text-foreground">
                <Quote
                  size={16}
                  strokeWidth={1.5}
                  className="mt-1 shrink-0 text-muted-foreground"
                  aria-hidden
                />
                {character.phrase}
              </p>
            ) : null}

            <dl className="mt-6 space-y-5 text-sm leading-6">
              {character.signature ? (
                <div>
                  <dt className="font-semibold text-foreground">
                    이 캐릭터다운 몸짓
                  </dt>
                  <dd className="mt-1 text-muted-foreground">
                    {character.signature}
                  </dd>
                </div>
              ) : null}
              {character.likes ? (
                <div>
                  <dt className="font-semibold text-foreground">좋아하는 것</dt>
                  <dd className="mt-1 text-muted-foreground">
                    {character.likes}
                  </dd>
                </div>
              ) : null}
              {character.relations && character.relations.length > 0 ? (
                <div>
                  <dt className="font-semibold text-foreground">친구 사이</dt>
                  <dd className="mt-1">
                    <ul className="space-y-1.5 text-muted-foreground">
                      {character.relations.map((r) => (
                        <li key={r.name}>
                          <span className="font-medium text-secondary-foreground">
                            {r.name}
                          </span>{" "}
                          · {r.text}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ) : null}
              {character.episodes.length > 0 ? (
                <div>
                  <dt className="font-semibold text-foreground">
                    이런 이야기가 있어요
                  </dt>
                  <dd className="mt-1">
                    <ul className="list-disc space-y-1.5 pl-5 text-muted-foreground marker:text-border">
                      {character.episodes.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ) : null}
              {character.moods && character.moods.length > 0 ? (
                <div>
                  <dt className="font-semibold text-foreground">대표 표정</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {character.moods.map((m) => (
                      <span
                        key={m}
                        className="rounded-md border border-border bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                      >
                        {m}
                      </span>
                    ))}
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

export function CharacterExplorer({
  characters,
  groups,
}: {
  characters: Character[];
  groups: string[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Character | null>(null);
  const [filter, setFilter] = useState<string>("전체");

  const featured = characters.filter((c) => c.featured);
  const others = useMemo(
    () =>
      characters.filter(
        (c) => !c.featured && (filter === "전체" || c.group === filter),
      ),
    [characters, filter],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (active && dialog && !dialog.open) dialog.showModal();
  }, [active]);

  const open = (c: Character) => setActive(c);

  return (
    <>
      {/* 솔바람 지붕뜰 10종 */}
      <ul
        id="featured"
        className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5"
      >
        {featured.map((c, i) => (
          <li key={c.slug}>
            <button
              type="button"
              onClick={() => open(c)}
              className="group flex h-full w-full flex-col overflow-hidden rounded-[14px] border border-border bg-card text-left transition duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[hsl(var(--plomus-divider))] hover:bg-surface-elevated motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              aria-haspopup="dialog"
            >
              <span className="relative block aspect-[4/5] w-full bg-[hsl(36_30%_90%)]">
                <CharacterImage
                  character={c}
                  priority={i < 5}
                  sizes="(min-width: 1024px) 220px, (min-width: 768px) 30vw, 50vw"
                />
              </span>
              <span className="flex flex-1 flex-col p-4">
                <span className="text-lg font-semibold text-foreground">
                  {c.name}
                </span>
                <span className="text-xs text-muted-foreground">{c.concept}</span>
                <span className="mt-2 line-clamp-3 text-sm leading-6 text-secondary-foreground">
                  {c.logline}
                </span>
                {c.moods && c.moods[0] ? (
                  <span className="mt-3 inline-flex w-fit items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                    <Sparkles size={12} strokeWidth={1.5} aria-hidden />
                    {c.moods[0]}
                  </span>
                ) : null}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* 전체 라인업 */}
      <div id="lineup" className="mt-24 scroll-mt-24">
        <header className="max-w-2xl">
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl">
            더 많은 친구들
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground lg:text-lg lg:leading-8">
            동물, 사물과 로봇, 그리고 사람 캐릭터까지. 카드를 누르면 성격과
            이야기 씨앗을 볼 수 있습니다.
          </p>
        </header>
        <div
          role="tablist"
          aria-label="캐릭터 분류"
          className="mt-8 flex flex-wrap gap-2"
        >
          {["전체", ...groups].map((g) => {
            const count =
              g === "전체"
                ? characters.filter((c) => !c.featured).length
                : characters.filter((c) => !c.featured && c.group === g).length;
            const selected = filter === g;
            return (
              <button
                key={g}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(g)}
                className={cn(
                  "h-9 rounded-full border px-4 text-sm transition-colors duration-150",
                  selected
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-secondary-foreground hover:bg-muted/60",
                )}
              >
                {g} <span className="opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {others.map((c) => (
            <li key={c.slug}>
              <button
                type="button"
                onClick={() => open(c)}
                aria-haspopup="dialog"
                className="group flex h-full w-full flex-col overflow-hidden rounded-[10px] border border-border bg-card text-left transition duration-200 hover:-translate-y-0.5 hover:bg-surface-elevated motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="relative block aspect-square w-full bg-[hsl(36_30%_90%)]">
                  <CharacterImage
                    character={c}
                    sizes="(min-width: 1280px) 220px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  />
                </span>
                <span className="flex flex-1 flex-col p-3.5">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-foreground">{c.name}</span>
                    <span className="truncate text-xs text-muted-foreground">
                      {c.concept}
                    </span>
                  </span>
                  <span className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted-foreground">
                    {c.logline}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <CharacterDialog
        character={active}
        dialogRef={dialogRef}
        onClose={() => setActive(null)}
      />
    </>
  );
}
