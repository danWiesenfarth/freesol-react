import Hero from '@/components/Layout/landing-page/Hero';
import { heroContent } from '@/data/pages.data';
import PhotoGrid from '@/components/Photography/PhotoGrid';

import ProjectsOverview from '@/components/Layout/project-preview/ProjectsOverview';
import { collectionsData } from '@/data/collections/collection.data';
import Layout from '@/components/Layout/Layout';
import { europePhotos } from '@/data/regions/europe.data';

export default function EuropePage() {
  return (
    <main>
      <Hero heroContent={heroContent.europe} />
      <Layout>
        <PhotoGrid photos={europePhotos} />
        <ProjectsOverview content={collectionsData} />
      </Layout>
    </main>
  );
}
