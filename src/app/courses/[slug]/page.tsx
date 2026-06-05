import { courses } from "@/data/courses";
import { notFound } from "next/navigation";

import { CourseHero } from "@/components/course/CourseHero";
import WhatYouLearn from "@/components/course/WhatYouLearn";
import CurriculumAccordion from "@/components/course/CurriculumAccordion";
import ToolsCovered from "@/components/course/ToolsCovered";
import Testimonials from "@/components/course/Testimonials";
import TargetAudience from "@/components/course/TargetAudience";
import ProgramDetails from "@/components/course/ProgramDetails";
import StickyEnrollBar from "@/components/course/StickyEnrollBar";

export default function CoursePage({ params }: { params: { slug: string } }) {
  const course = courses[params.slug as keyof typeof courses];

  if (!course) return notFound();

  return (
    <>
      <CourseHero data={course.hero} title={course.title} />
      <WhatYouLearn data={course.outcomes} />
      <TargetAudience data={course.targetAudience} />
      <CurriculumAccordion data={course.curriculum} />
      <ToolsCovered data={course.tools} />
      <ProgramDetails data={course.programDetails} />
      <Testimonials data={course.testimonials} />
      <StickyEnrollBar />
    </>
  );
}
