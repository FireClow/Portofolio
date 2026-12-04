import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { KasiraCaseStudy } from "@/components/kasira-case-study";
import { ProjectDetail } from "@/components/project-detail";
import { getProjectPage, kasiraMeta, projectSlugs } from "@/lib/project-details";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getProjectPage(slug);
  if (!page) return {};

  const title = slug === "kasira" ? kasiraMeta.title : `Kenji Lawrence — ${page.project.title}`;
  const description = slug === "kasira" ? kasiraMeta.description : page.project.summary.en;

  return {
    title: { absolute: title },
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: page.project.image
        ? [{ url: page.project.image, alt: page.project.imageAlt?.en ?? page.project.title }]
        : undefined,
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getProjectPage(slug);
  if (!page) notFound();

  return (
    <>
      {slug === "kasira" ? (
        <KasiraCaseStudy project={page.project} copy={page.copy} />
      ) : (
        <ProjectDetail project={page.project} copy={page.copy} />
      )}
      <Footer />
    </>
  );
}
