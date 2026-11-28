// components/lesson/grammar-section.tsx
import { Handshake, PlayCircle, Share2 } from "lucide-react";
import { SectionHeader } from "./section-header";
import { ButtonAudio } from "@/components/entities/button-audio";
import { Grammar } from "@/types/types";

function PatternCard({
  n, title, meaning, children,
}: { n: number; title: string; meaning: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-card p-6 shadow-sm">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-primary-foreground">
            {n}
          </span>
          <h3 className="font-heading text-xl font-bold text-primary">{title}</h3>
        </div>
        <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs font-semibold text-secondary-foreground">
          Ý nghĩa: {meaning}
        </span>
      </div>
      {children}
    </div>
  );
}

function Example({ jp, romaji, vi, audio }: { jp: React.ReactNode; romaji: string; vi: string; audio: string }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-lg bg-card p-3">
      <div>
        <p className="font-jp text-lg font-medium">{jp}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{romaji}</p>
        <p className="mt-1 text-sm font-medium text-primary">{vi}</p>
      </div>
      <ButtonAudio word={audio} />
    </div>
  );
}

const hl = "font-bold text-primary";

export function GrammarSection({ grammars }: { grammars: Grammar[] }) {
  return (
    <section id="section-bunpou" className="scroll-mt-32">
      <SectionHeader icon={Share2} eyebrow="Phần 3 • Grammar Structures" title="Giải thích Ngữ pháp trọng điểm (文法 - Bunpou)" />

      <div className="space-y-6">
        {grammars.length > 0 && grammars.map((grammar, index) => (
          <PatternCard key={index} n={index + 1} title={grammar.pattern} meaning={grammar.meaning}>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              - Là thể phủ định lịch sự của <span className="font-jp font-bold">です</span>.<br />
              - <span className={`font-jp ${hl}`}>じゃありません</span> thường dùng trong hội thoại thường ngày. Trong văn viết trang trọng, dùng <span className={`font-jp ${hl}`}>ではありません</span>.
            </p>
            <div className="rounded-xl bg-muted p-4">
              <Example
                jp={<>サントスさん <span className={hl}>は</span> がくせい <span className="font-bold text-destructive">じゃありません</span>。</>}
                romaji="Santosu-san wa gakusei ja arimasen."
                vi="Anh Santos không phải là học sinh (Anh ấy là nhân viên công ty)."
                audio="サントスさんはがくせいじゃありません"
              />
            </div>
          </PatternCard>
        ))}

        <div className="rounded-xl bg-muted p-6">
          <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Handshake className="size-[18px]" /> Văn hóa giao tiếp &amp; Ứng xử Nhật Bản
          </div>
          <h4 className="mb-2 font-heading text-2xl font-semibold">Quy tắc xưng hô và Lời chào đầu tiên (初対面)</h4>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
            Khi gặp mặt lần đầu tiên, hãy cúi chào khoảng 15° - 30° và nói{" "}
            <strong className="font-jp text-primary">「初めまして」(Hajimemashite)</strong>. Sau khi giới thiệu họ tên, luôn kết thúc bằng câu{" "}
            <strong className="font-jp text-primary">「どうぞ よろしく お願いします」(Douzo yoroshiku onegaishimasu)</strong> (Từ nay xin nhờ anh/chị giúp đỡ cho). Tuyệt đối không tự thêm <em>~san</em> sau tên của chính bản thân mình!
          </p>
          <div className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-primary hover:underline">
            <PlayCircle className="size-4" /> Xem video mô phỏng tư thế cúi chào Ojigi (お辞儀) chuẩn
          </div>
        </div>
      </div>
    </section>
  );
}