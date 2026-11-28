import { Bookmark, Brush, PenTool } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "./section-header";
import { Lesson } from "@/types/types";
import { ButtonBookmarked } from "@/components/entities/button-bookmarked";
import { KanjiDetails } from "@/components/entities/card-kanji";

export function KanjiSection({ lesson }: { lesson: Pick<Lesson, "kanjis"> }) {
  return (
    <section id="section-kanji" className="scroll-mt-32">
      <SectionHeader
        icon={Brush}
        eyebrow="Phần 2 • Basic Ideograms"
        title="Hán tự cơ bản Bài 1 (漢字 - Kanji)"
        actions={
          <p className="font-mono text-xs text-muted-foreground">6 chữ số đếm &amp; chỉ người căn bản của N5</p>
        }
      />

      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted font-mono text-xs uppercase tracking-wider text-muted-foreground">
                <th className="min-w-[80px] px-4 py-3.5 text-center">Chữ Hán</th>
                <th className="min-w-[120px] px-4 py-3.5">Hán Việt &amp; Nét</th>
                <th className="min-w-[150px] px-4 py-3.5">Âm On (音読み)</th>
                <th className="min-w-[170px] px-4 py-3.5">Âm Kun (訓読み)</th>
                <th className="min-w-[220px] px-4 py-3.5">Nghĩa &amp; Từ ghép tiêu biểu</th>
                <th className="min-w-[110px] px-4 py-3.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {lesson.kanjis.map((k) => (
                <tr key={k.character} className="transition-colors hover:bg-muted/60">
                  <td className="px-4 py-4 text-center">
                    <div className="mx-auto flex size-14 items-center justify-center rounded-xl border border-border bg-muted shadow-inner">
                      <span className="font-jp text-[32px] font-bold leading-none text-primary">{k.character}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <h4 className="font-heading text-base font-bold text-primary">{k.kunyomi}</h4>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span className="rounded-full bg-primary/10 px-2 font-mono text-[11px] text-primary">
                        {k.strokeCount} NÉT
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{k.onyomi}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-jp text-sm font-medium text-primary">
                    {<div>{k.onyomi}</div>}
                  </td>
                  <td className="px-4 py-4 font-jp text-sm font-medium text-primary">
                    {<div>{k.kunyomi}</div>}
                  </td>
                  <td className="px-4 py-4">
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-muted-foreground">{k.meaning}</div>
                      <div className="inline-flex items-center gap-2 rounded bg-muted px-2.5 py-1 text-xs">
                        <span className="font-jp font-medium text-primary">{k.onyomi}</span>
                        <span className="text-muted-foreground">→ {k.meaning}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <KanjiDetails kanji={k} />
                      <ButtonBookmarked itemId={k.id} itemType='kanji' />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}