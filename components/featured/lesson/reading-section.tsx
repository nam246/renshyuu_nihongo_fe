"use client";

import { useState } from "react";
import { BookOpen, BookMarked, ChevronRight, ListChecks } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";

type ReadingSegment = string | { k: string; r: string };

const reading: ReadingSegment[][] = [
  ["わたしは マイク・ミラーです。"],
  ["アメリカから来ました。　サラリーマンではありません。"],
  ["カリナさんは大学の学生です。"],
];
const readingVi = [
  "Tôi là Mike Miller.",
  "Tôi đến từ Mỹ. Tôi không phải là nhân viên công ty.",
  "Bạn Karina là sinh viên đại học.",
];
const readingSideWords = [
  { jp: "アメリカ", vi: "nước Mỹ" },
  { jp: "来ました", vi: "đã đến" },
  { jp: "大学", vi: "trường đại học" },
  { jp: "学生", vi: "học sinh, sinh viên" },
];

export function ReadingSection() {
  const [large, setLarge] = useState(false);
  const [tf, setTf] = useState<{ ok: boolean; text: string } | null>(null);

  const answer = (value: boolean) =>
    setTf(
      value === false
        ? { ok: true, text: "Chính xác! カリナさんは 学生です (Sinh viên ĐH Fuji, không phải nhân viên IMC)." }
        : { ok: false, text: "Sai rồi! Hãy xem lại đoạn đọc về chị Karina." },
    );

  return (
    <section id="section-dokkai" className="scroll-mt-32">
      <SectionHeader
        icon={BookMarked}
        eyebrow="Phần 5 • Reading Practice"
        title="Luyện đọc hiểu ngắn (読解 - Dokkai)"
        description="Luyện nhận diện mặt chữ Hiragana, Katakana và mẫu câu giới thiệu trong ngữ cảnh chuẩn Minna."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl bg-card p-6 shadow-sm md:p-8 lg:col-span-8">
          <div className="mb-6 flex items-center justify-between pb-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              Văn bản mẫu số 01: マイク・ミラーさん
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-muted-foreground">Cỡ chữ đọc:</span>
              <button className="rounded bg-muted px-2 py-0.5 font-mono text-xs hover:text-primary" onClick={() => setLarge(false)}>A-</button>
              <button className="rounded bg-muted px-2 py-0.5 font-mono text-xs hover:text-primary" onClick={() => setLarge(true)}>A+</button>
            </div>
          </div>

          <article className={cn("space-y-4 font-jp leading-loose", large ? "text-xl" : "text-lg")}>
            {reading.map((para, i) => (
              <p key={i}>
                {para.map((seg, j) =>
                  typeof seg === "string" ? (
                    seg
                  ) : (
                    <ruby key={j}>
                      {seg.k}
                      <rt className="font-jp text-[11px] text-primary">{seg.r}</rt>
                    </ruby>
                  ),
                )}
              </p>
            ))}
          </article>

          <details className="group mt-6 cursor-pointer pt-4">
            <summary className="flex select-none items-center gap-1.5 font-mono text-xs font-semibold text-primary">
              <ChevronRight className="size-4 transition-transform group-open:rotate-90" />
              Xem bản dịch tiếng Việt tương đương
            </summary>
            <div className="mt-3 space-y-1 rounded-xl bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
              {readingVi.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </details>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-xl bg-card p-5 shadow-sm">
            <h4 className="mb-3 flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <BookOpen className="size-4" /> Từ mới xuất hiện bên lề
            </h4>
            <div className="space-y-2.5 text-xs">
              {readingSideWords.map((w) => (
                <div key={w.jp} className="flex items-baseline justify-between rounded bg-muted px-2.5 py-1">
                  <span className="font-jp font-medium">{w.jp}</span>
                  <span className="text-muted-foreground">{w.vi}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-card p-5 shadow-sm">
            <h4 className="mb-2 flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary">
              <ListChecks className="size-4" /> Kiểm tra Đúng (◯) / Sai (✕)
            </h4>
            <p className="mb-3 font-jp text-sm">1. カリナさんは IMCの 社員ですか？</p>
            <div className="flex items-center gap-2">
              <button className="flex-1 rounded-lg bg-muted py-1.5 font-jp text-sm font-bold transition-colors hover:bg-destructive hover:text-white" onClick={() => answer(false)}>
                ✕ Sai (いいえ)
              </button>
              <button className="flex-1 rounded-lg bg-muted py-1.5 font-jp text-sm font-bold transition-colors hover:bg-primary hover:text-primary-foreground" onClick={() => answer(true)}>
                ◯ Đúng (はい)
              </button>
            </div>
            <p className={cn("mt-2 min-h-3.5 text-center text-xs font-medium", tf?.ok ? "text-primary" : "text-destructive")}>
              {tf?.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}