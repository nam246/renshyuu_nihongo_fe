"use client";

import { BookText, Brain, Ear, PenLine, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type SectionId = "all" | "tango" | "kanji" | "bunpou" | "choukai" | "dokkai";

const tabs = [
  { id: "tango", label: "1. Từ vựng (単語)", icon: BookText, badge: "10" },
  { id: "kanji", label: "2. Chữ Hán (漢字)", icon: PenLine, badge: "6" },
  { id: "bunpou", label: "3. Ngữ pháp (文法)", icon: Share2, badge: "4 mẫu" },
  { id: "choukai", label: "4. Luyện nghe (聴解)", icon: Ear },
  { id: "dokkai", label: "5. Bài đọc (読解)", icon: Brain },
] as const;

type Props = { active: SectionId; onChange: (id: SectionId) => void };

export function SectionTabs({ active, onChange }: Props) {
  const base = "flex items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 font-mono text-xs transition-all";
  const on = "bg-primary font-semibold text-primary-foreground shadow-sm";
  const off = "bg-muted text-muted-foreground hover:text-primary";

  return (
    <div className="sticky top-16 z-30 mb-6 bg-background/95 pb-4 pt-2 backdrop-blur-md">
      <div className="flex items-center gap-2 overflow-x-auto py-1">
        <button className={cn(base, active === "all" ? on : off)} onClick={() => onChange("all")}>
          Tất cả nội dung
        </button>
        {tabs.map(({ id, label, icon: Icon, ...rest }) => (
          <button key={id} className={cn(base, active === id ? on : off)} onClick={() => onChange(id)}>
            <Icon className="size-4" />
            <span>{label}</span>
            {"badge" in rest && (
              <span className="rounded-full bg-background/30 px-1.5 text-[10px]">{rest.badge}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}