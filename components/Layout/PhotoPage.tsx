import Hero from '@/components/Layout/landing-page/Hero';
import PhotoGrid from '@/components/Photography/PhotoGrid';
import ProjectsOverview from '@/components/Layout/project-preview/ProjectsOverview';
import Layout from './Layout';
import { regionsData } from '@/data/regions/regions.data';

import type { HeroProps } from '@/data/interfaces/hero.interface';
import type { PhotoProps } from '@/data/interfaces/photo.interface';

interface PhotoPageProps {
  hero: HeroProps['heroContent'];
  photos: PhotoProps[];
  projects: typeof regionsData;
}

export default function PhotoPage({ hero, photos, projects }: PhotoPageProps) {
  return (
    <main>
      <Hero heroContent={hero} />
      <Layout>
        <PhotoGrid photos={photos} />
        <ProjectsOverview content={projects} />
      </Layout>
    </main>
  );
}
