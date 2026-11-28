"use client";

import { useState } from "react";
import { Bookmark, BookmarkCheck, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ItemLevelBadge } from "@/components/entities/item-level-badge";
import { Lesson, Level, Source } from "@/types/types";

export function LessonHero({lesson}: {lesson: Lesson}) {

  return (
    <div className="relative mb-8 overflow-hidden rounded-xl bg-card p-6 shadow-sm md:p-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-8 -right-6 select-none font-jp text-[180px] font-bold leading-none text-muted-foreground/10"
      >
        一
      </div>

      <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <ItemLevelBadge level={lesson.level} />
            <span className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 font-mono text-xs font-medium text-secondary-foreground">
              <Clock className="size-3.5" /> ~45 phút
            </span>
            <span className="rounded-full bg-muted px-2.5 py-0.5 font-mono text-xs font-medium text-muted-foreground">
              {Source[lesson.source as unknown as keyof typeof Source]}
            </span>
          </div>
          <h1 className="mb-2 font-heading text-[32px] font-semibold leading-10 tracking-tight text-primary">
            {lesson.title}
          </h1>
          <p className="mb-3 font-jp text-lg text-muted-foreground">{lesson.subTitle ? lesson.subTitle : '第1課: 自己紹介・国籍・職業'}</p>
          <p className="leading-relaxed text-muted-foreground">
            Làm quen với đại từ nhân xưng, danh xưng lịch sự, cấu trúc khẳng định/phủ định cơ bản với trợ từ{" "}
            <span className="font-semibold text-primary">は</span> và{" "}
            <span className="font-semibold text-primary">です</span>, cách hỏi thông tin và các chữ Hán vỡ lòng.
          </p>
        </div>
      </div>
    </div>
  );
}