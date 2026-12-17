import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/data/courses";
import { CourseDetail } from "@/components/courses/course-detail";
export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();
  return <CourseDetail course={course} />;
}