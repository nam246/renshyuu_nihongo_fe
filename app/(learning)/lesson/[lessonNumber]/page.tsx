import { LessonHero } from "@/components/featured/lesson/lesson-hero";
import { LessonView } from "@/components/featured/lesson/lesson-view";
import { getGrammars, getKanjis, getLessons, getVocabularies } from "@/lib/data";
import { Level } from "@/types/types";

export default async function LessonDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ "lesson-number": string }>;
  searchParams: Promise<{ level?: Level }>;
}) {
  const { "lesson-number": lessonNumber } = await params;
  const { level = Level.N5 } = await searchParams;
  const lessons = await getLessons(level);
  
  const lesson = lessons.find(
    (item) => String(item.lessonNumber) === lessonNumber,
  ) ?? lessons[0];
  const lessonId = lesson?.id;

  return (
    <div className="flex w-full flex-col">
      <LessonHero lesson={lesson} />
      <LessonView
        vocabularies={lesson.vocabularies.filter((item) => item.lessonId === lessonId)}
        kanjis={lesson.kanjis.filter((item) => item.lessonId === lessonId)}
        grammars={lesson.grammars.filter((item) => item.lessonId === lessonId)}
      />
    </div>
  );
}