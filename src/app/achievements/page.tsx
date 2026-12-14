import type { Metadata } from 'next';
import { Achievements } from '@/components/sections/Achievements';
import { Certifications } from '@/components/sections/Certifications';

export const metadata: Metadata = {
  title: 'Achievements & Certifications',
  description:
    'Hackathon honors including HacXLerate 2026 Grand Finalist, Bharat Buildathon 1st Runner-Up, byteBuilt 1.0 Top 10, Integrated Green Mobility Ideathon 2026, and Microsoft Azure AZ-900, AI-900 & DP-900 certifications.',
};

export default function AchievementsPage() {
  return (
    <div className="w-full pt-16 sm:pt-20">
      {/* Part 1: Achievements Horizontal Gallery */}
      <Achievements />

      {/* Part 2: Certifications Ink-Flood Index */}
      <Certifications />
    </div>
  );
}
