import { LessonHeader } from "@/components/featured/lesson/lesson-header";
import { Lesson, Level } from '@/types/types';
import { getLessons } from '@/lib/data';
import Link from 'next/link';
import { BookOpen, ChevronRight, GraduationCap } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/featured/page-header';

export default async function LessonsPage({
  searchParams,
}: {
  searchParams: Promise<{ level?: Level }>;
}) {
  const { level = Level.N5 } = await searchParams;
  const lessons: Lesson[] = await getLessons(level);

  return (
    <>
      <LessonHeader />
      <PageHeader
        title={`Danh sách bài học ${level}`}
        description='Chọn một bài học để bắt đầu ôn tập.'
      />

      {lessons.length === 0 ? (
        <div className='rounded-xl border border-dashed p-10 text-center text-muted-foreground'>
          Chưa có bài học nào cho cấp độ {level}.
        </div>
      ) : (
        <div className='grid gap-4 md:grid-cols-2'>
          {lessons.map((lesson) => (
            <Card key={lesson.id} className='gap-4 transition-shadow hover:shadow-md'>
              <CardHeader>
                <div className='flex items-center justify-between gap-3'>
                  <CardTitle className='flex items-center gap-2 text-xl'>
                    <BookOpen className='size-5 text-primary' />
                    Bài {lesson.lessonNumber}
                  </CardTitle>
                  <Badge variant='secondary'>{lesson.level}</Badge>
                </div>
                <CardDescription className='flex items-center gap-1.5'>
                  <GraduationCap className='size-4' />
                  {lesson.source}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <p className='font-medium'>
                  {lesson.lessonTitle ?? `Bài học số ${lesson.lessonNumber}`}
                </p>
              </CardContent>

              <CardFooter>
                <Button asChild className='ml-auto'>
                  <Link href={`/lesson/${lesson.lessonNumber}?level=${lesson.level}`}>
                    Xem bài học
                    <ChevronRight className='size-4' />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </>
  )
}