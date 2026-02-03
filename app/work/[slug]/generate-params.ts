import { PROJECTS } from '@/app/constants/projects';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}
