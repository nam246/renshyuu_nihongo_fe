"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Vocabulary } from "@/types/types";

type Props = { open: boolean; onClose: () => void; vocabularies: Vocabulary[] };

export function FlashcardModal({ open, onClose, vocabularies }: Props) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (open) {
      setIndex(0);
      setFlipped(false);
    }
  }, [open]);

  if (!open) return null;
  if (vocabularies.length === 0) return null;
  const card = vocabularies[index];
  const go = (d: number) => {
    setIndex((i) => (i + d + vocabularies.length) % vocabularies.length);
    setFlipped(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-xs font-bold text-primary">
            Thẻ ghi nhớ từ vựng (Flashcard {index + 1}/{vocabularies.length})
          </span>
          <Button variant="ghost" size="icon" className="size-8 rounded-full" onClick={onClose}>
            <X className="size-[18px]" />
          </Button>
        </div>

        <button
          onClick={() => setFlipped((f) => !f)}
          className="flex h-64 w-full select-none flex-col items-center justify-center rounded-xl bg-muted p-6 text-center transition-transform duration-300 hover:scale-[1.01]"
        >
          {flipped ? (
            <>
              <span className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Nghĩa tiếng Việt
              </span>
              <h2 className="mb-2 font-heading text-3xl font-bold">{card.meaning}</h2>
              <p className="text-xs text-muted-foreground">Loại từ: {card.wordType}</p>
            </>
          ) : (
            <>
              <span className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Nhấn để lật nghĩa
              </span>
              <h2 className="mb-1 font-jp text-[52px] font-bold text-primary">{card.word}</h2>
              <span className="font-mono text-sm text-muted-foreground">{card.romaji}</span>
            </>
          )}
        </button>

        <div className="mt-6 flex items-center justify-between">
          <Button variant="secondary" onClick={() => go(-1)}>
            <ChevronLeft className="size-4" /> Từ trước
          </Button>
          <span className="font-mono text-xs text-muted-foreground">
            {index + 1} / {vocabularies.length}
          </span>
          <Button onClick={() => go(1)}>
            Từ kế tiếp <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}