import type { Metadata } from 'next';
import { Skills } from '@/components/sections/Skills';

export const metadata: Metadata = {
  title: 'Skills & Stack',
  description:
    'The periodic table of technical competencies: Python, Java, C++, C, SQL, HTML, Machine Learning, NLP, Data Analysis, Operating Systems, Scikit-learn, Streamlit, MariaDB, Microsoft Azure, Git, and n8n.',
};

export default function SkillsPage() {
  return (
    <div className="w-full pt-16 sm:pt-20">
      <Skills />
    </div>
  );
}
