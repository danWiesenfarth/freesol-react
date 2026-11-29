import Hero from '@/components/Layout/landing-page/Hero';
import { heroContent } from '@/data/pages.data';
import PhotoGrid from '@/components/Photography/PhotoGrid';
import ProjectsOverview from '@/components/Layout/project-preview/ProjectsOverview';
import { collectionsData } from '@/data/collections/collection.data';
import Layout from '@/components/Layout/Layout';
import { arcticPhotos } from '@/data/regions/arctic.data';

export default function ArcticPage() {
  return (
    <main>
      <Hero heroContent={heroContent.arctic} />
      <Layout>
        <PhotoGrid photos={arcticPhotos} />
        <ProjectsOverview content={collectionsData} />
      </Layout>
    </main>
  );
}
