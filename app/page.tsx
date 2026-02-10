import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { Summary } from '@/components/Summary';
import { Competencies } from '@/components/Competencies';
import { Experience } from '@/components/Experience';
import { Education } from '@/components/Education';
import { Achievements } from '@/components/Achievements';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-900">
      <Navigation />
      <Hero />
      <Summary />
      <Competencies />
      <Experience />
      <Education />
      <Achievements />
      <Contact />
    </main>
  );
}
