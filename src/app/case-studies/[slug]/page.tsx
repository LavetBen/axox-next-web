import type { Metadata } from "next";
import { caseStudiesData } from "@/data/caseStudies";
import { SingleCaseStudyClient } from "@/components/pages/SingleCaseStudyClient";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return caseStudiesData.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudiesData.find((s) => s.slug === slug);

  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${study.title} | Axox Case Study`,
    description: study.subtitle,
  };
}

export default async function SingleCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudiesData.find((s) => s.slug === slug);

  if (!study) {
    notFound();
  }

  return <SingleCaseStudyClient caseStudy={study} />;
}
