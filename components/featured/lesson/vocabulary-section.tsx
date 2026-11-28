"use client";

import { useState } from "react";
import { Bookmark, BookmarkCheck, Languages, Layers, Lightbulb, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "./section-header";
import { FlashcardModal } from "./flashcard-modal";
import { Vocabulary, WordType } from "@/types/types";
import { VocabularyDetails } from "@/components/entities/card-vocabulary";
import {ButtonBookmarked} from "@/components/entities/button-bookmarked";
import { ItemWordTypeBadge } from "@/components/entities/item-wordtype-badge";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  window.speechSynthesis.speak(utterance);
}

export function VocabularySection({ vocabularies }: { vocabularies: Vocabulary[] }) {
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [flashOpen, setFlashOpen] = useState(false);

  const toggle = (k: string) =>
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(k) ? next.delete(k) : next.add(k);
      return next;
    });

  const playAll = async () => {
    for (const v of vocabularies) {
      speakJa(v.word);
      await new Promise((r) => setTimeout(r, 1500));
    }
  };  

  return (
    <section id="section-tango" className="scroll-mt-32">
      <SectionHeader
        icon={Languages}
        eyebrow="Phần 1 • Vocabulary Focus"
        title="Từ vựng trọng tâm (単語 - Tango)"
        actions={
          <div className="flex items-center gap-3">
            <Button variant="secondary" size="sm" onClick={playAll}>
              <Volume2 className="size-4" /> Nghe toàn bộ từ
            </Button>
            <Button size="sm" onClick={() => setFlashOpen(true)}>
              <Layers className="size-4" /> Chế độ Flashcard ({vocabularies.length})
            </Button>
          </div>
        }
      />

      <div className="mb-6 flex items-start gap-3 rounded-xl bg-primary/5 p-4">
        <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary" />
        <p className="text-sm text-muted-foreground">
          <strong className="font-medium text-primary">Mẹo học:</strong> Trong tiếng Nhật, người nói thường lược bỏ{" "}
          <span className="font-jp">わたし (Watashi)</span> khi đối tượng đã rõ trong ngữ cảnh. Tránh dùng{" "}
          <span className="font-jp">あなた (Anata)</span> với người lớn tuổi hoặc cấp trên, hãy gọi bằng{" "}
          <span className="font-medium">Họ + さん</span>.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted font-mono text-xs uppercase tracking-wider text-muted-foreground">
                <th className="w-12 px-4 py-3.5 text-center">#</th>
                <th className="min-w-[160px] px-4 py-3.5">Từ vựng (Kana &amp; Romaji)</th>
                <th className="min-w-[100px] px-4 py-3.5">Hán tự</th>
                <th className="min-w-[100px] px-4 py-3.5">Loại từ</th>
                <th className="min-w-[220px] px-4 py-3.5">Ý nghĩa tiếng Việt</th>
                <th className="min-w-[100px] px-4 py-3.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {vocabularies.map((v, i) => (
                <tr key={v.id} className="transition-colors hover:bg-muted/60">
                  <td className="px-4 py-3.5 text-center font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-jp text-base font-semibold text-primary">{v.word}</div>
                    <div className="font-mono text-xs text-muted-foreground">{v.romaji}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="rounded bg-primary/10 px-2 py-0.5 font-jp text-sm font-medium text-primary">
                      {v.word}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <ItemWordTypeBadge wordType={WordType[v.wordType as unknown as keyof typeof WordType]}/>
                  </td>
                  <td className="px-4 py-3.5 font-medium">
                    {v.meaning}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center justify-end gap-1">
                      <VocabularyDetails vocabulary={v} />
                      <ButtonBookmarked itemId={v.id} itemType='vocabulary' />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <FlashcardModal
        open={flashOpen}
        onClose={() => setFlashOpen(false)}
        vocabularies={vocabularies}
      />
    </section>
  );
}