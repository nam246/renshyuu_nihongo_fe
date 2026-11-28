"use client";

import { useState } from "react";
import { Ear, FileText, Eye, EyeOff, Forward, Headphones, HelpCircle, Pause, Play, Rewind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";

const dialogue = [
  { speaker: "佐藤", jp: "おはようございます。佐藤です。", vi: "Chào buổi sáng. Tôi là Satou." },
  { speaker: "ミラー", jp: "おはようございます。マイク・ミラーです。アメリカから来ました。", vi: "Chào buổi sáng. Tôi là Mike Miller. Tôi đến từ Mỹ." },
  { speaker: "佐藤", jp: "会社員ですか。", vi: "Anh là nhân viên công ty à?" },
  { speaker: "ミラー", jp: "いいえ、学生です。", vi: "Không, tôi là sinh viên." },
];

const TOTAL = 84; // 01:24
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
const options = [
  { v: "A", label: "A. 日本人 (Người Nhật)" },
  { v: "B", label: "B. アメリカ人 (Người Mỹ)" },
  { v: "C", label: "C. イギリス人 (Người Anh)" },
];

export function ListeningSection() {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(24);
  const [speed, setSpeed] = useState(1);
  const [showTrans, setShowTrans] = useState(true);
  const [answer, setAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const skip = (d: number) => setTime((t) => Math.min(TOTAL, Math.max(0, t + d)));
  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTime(Math.round(((e.clientX - r.left) / r.width) * TOTAL));
  };

  const check = () => {
    if (!answer) return setFeedback({ ok: false, text: "Vui lòng chọn 1 phương án!" });
    setFeedback(
      answer === "B"
        ? { ok: true, text: "Chính xác! ミラーさんはアメリカから来ました (Anh Miller đến từ nước Mỹ)." }
        : { ok: false, text: "Chưa chính xác. Hãy nghe lại đoạn: 「アメリカから 来ました」" },
    );
  };

  return (
    <section id="section-choukai" className="scroll-mt-32">
      <SectionHeader
        icon={Ear}
        eyebrow="Phần 4 • Listening Comprehension"
        title="Luyện nghe hội thoại (聴解 - Choukai)"
        description="Chủ đề: Cuộc gặp gỡ làm quen đầu tiên tại trường học giữa anh Miller và cô Satou."
      />

      {/* Player */}
      <div className="mb-6 rounded-xl bg-card p-6 shadow-sm">
        <div className="mb-5 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md">
              <Headphones className="size-8" />
            </div>
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">Bài nghe hội thoại 1.1</span>
              <h4 className="font-heading text-lg font-bold">初めまして (Hân hạnh làm quen)</h4>
              <p className="font-mono text-xs text-muted-foreground">Thời lượng: {fmt(TOTAL)} • Giọng chuẩn Tokyo NHK</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="secondary" size="icon" className="size-10 rounded-full" onClick={() => skip(-10)} title="Lùi lại 10s">
              <Rewind className="size-5" />
            </Button>
            <Button size="icon" className="size-12 rounded-full shadow-md" onClick={() => setPlaying((p) => !p)}>
              {playing ? <Pause className="size-7" /> : <Play className="size-7" />}
            </Button>
            <Button variant="secondary" size="icon" className="size-10 rounded-full" onClick={() => skip(10)} title="Tua tới 10s">
              <Forward className="size-5" />
            </Button>
            <div className="ml-2 flex items-center rounded-lg bg-muted p-0.5 font-mono text-xs">
              {[0.8, 1, 1.2].map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={cn("rounded px-2.5 py-1", speed === s ? "bg-card font-bold text-primary shadow-sm" : "text-muted-foreground hover:text-primary")}
                >
                  {s.toFixed(1)}x
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs text-muted-foreground">
            <span>{fmt(time)}</span>
            <span>{fmt(TOTAL)}</span>
          </div>
          <div className="relative h-3 w-full cursor-pointer overflow-hidden rounded-full bg-muted" onClick={seek}>
            <div className="h-full rounded-full bg-primary transition-all duration-150" style={{ width: `${(time / TOTAL) * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Transcript */}
        <div className="rounded-xl bg-card p-6 shadow-sm lg:col-span-7">
          <div className="mb-4 flex items-center justify-between pb-2">
            <h4 className="flex items-center gap-2 font-heading text-base font-bold text-primary">
              <FileText className="size-[18px]" /> Kịch bản hội thoại (Kaiwa Transcript)
            </h4>
            <button className="flex items-center gap-1 font-mono text-xs font-semibold text-primary hover:underline" onClick={() => setShowTrans((s) => !s)}>
              {showTrans ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              {showTrans ? "Ẩn bản dịch" : "Hiện bản dịch"}
            </button>
          </div>
          <div className="space-y-4">
            {dialogue.map((d, i) => (
              <div key={i} className={cn("rounded-lg p-3", i === 1 ? "bg-primary/5" : "bg-muted/60")}>
                <span className="mb-1 block font-mono text-xs font-bold text-primary">{d.speaker}:</span>
                <p className="font-jp text-base">{d.jp}</p>
                {showTrans && <p className="mt-1 text-xs text-muted-foreground">{d.vi}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Quiz */}
        <div className="flex flex-col justify-between rounded-xl bg-card p-6 shadow-sm lg:col-span-5">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <HelpCircle className="size-4" /> Trắc nghiệm nghe hiểu nhanh
            </div>
            <h4 className="mb-4 font-heading text-base font-bold">
              Câu hỏi: ミラーさんは どこの国の人ですか？ (Anh Miller là người nước nào?)
            </h4>
            <div className="space-y-2.5">
              {options.map((o) => (
                <label key={o.v} className="flex cursor-pointer items-center gap-3 rounded-xl bg-muted p-3 transition-colors hover:bg-accent">
                  <input type="radio" name="quiz-ans" value={o.v} checked={answer === o.v} onChange={() => setAnswer(o.v)} className="size-4 accent-primary" />
                  <span className="font-jp text-sm">{o.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="mt-4 pt-5">
            <Button className="w-full" onClick={check}>Kiểm tra câu trả lời</Button>
            <p className={cn("mt-2 min-h-4 text-center text-xs font-medium", feedback?.ok ? "text-primary" : "text-destructive")}>
              {feedback?.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}