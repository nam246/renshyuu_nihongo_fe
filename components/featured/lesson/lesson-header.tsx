import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, SlidersHorizontal } from "lucide-react";
import LevelSelect from "@/components/entities/select-level";
import SelectSource from "@/components/entities/select-source";

export function LessonHeader() {
  return (
    <>
      <div className="mb-6 flex flex-col items-stretch justify-between gap-4 rounded-xl border border-border bg-card p-4 shadow-sm lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-muted-foreground">
            <SlidersHorizontal className="size-4 text-primary" /> Cấp độ:
          </span>
          <LevelSelect />
        </div>

        <div className="flex flex-1 flex-wrap items-center justify-end gap-3">
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="hidden font-mono sm:inline">Giáo trình:</span>
            <SelectSource />
          </label>
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="hidden font-mono sm:inline">Bài học:</span>
            <select className="cursor-pointer rounded-lg border-none bg-muted py-1.5 pl-3 pr-8 text-xs font-medium text-foreground focus:ring-1 focus:ring-ring">
              <option>Bài 1: Giới thiệu bản thân &amp; Nghề nghiệp</option>
              <option>Bài 2: Đồ vật xung quanh (これ・それ・あれ)</option>
              <option>Bài 3: Nơi chốn &amp; Phương hướng (ここ・そこ)</option>
              <option>Bài 4: Thời gian &amp; Hoạt động thường nhật</option>
              <option>Bài 5: Đi lại &amp; Phương tiện giao thông</option>
            </select>
          </label>
        </div>
      </div>
    </>
  );
}