import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang-server";
import { getProjects } from "@/lib/content";
import { ProjectDetail } from "@/components/project/project-detail";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getProjects(await getLang());
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, openGraph: { images: [p.cover] } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const projects = await getProjects(await getLang());
  const i = projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const next = projects[(i + 1) % projects.length];
  return <ProjectDetail project={projects[i]} next={next.slug === slug ? null : next} />;
}
