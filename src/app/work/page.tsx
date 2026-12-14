import type { Metadata } from 'next';
import { Work } from '@/components/sections/Work';

export const metadata: Metadata = {
  title: 'Work & Projects',
  description:
    'Featured software and AI projects: AI Email Priority Classifier (Python, ML, NLP), MedTrack (Java Swing, JDBC, MariaDB), and ALLOY – AI Creator Marketplace (React, Node.js, Supabase, PostgreSQL, Groq LLaMA).',
};

export default function WorkPage() {
  return (
    <div className="w-full pt-16 sm:pt-20">
      <Work />
    </div>
  );
}
