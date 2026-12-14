'use client';

import React, { useState } from 'react';
import { PROJECTS } from '@/lib/data';

export function Work() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);

  return (
    <section id="work" className="section-spacing border-b border-[rgba(13,13,13,0.08)] bg-[#f4f2ee]">
      <div className="site-container">
        {/* Section Header */}
        <div className="rv mb-10">
          <div className="mb-3">
            <span className="mono-tag">03 — Selected work</span>
          </div>
          <h2 className="heading-primary text-3xl sm:text-5xl lg:text-6xl">
            Software projects &amp; <span className="heading-accent">systems.</span>
          </h2>
        </div>

        {/* Desktop Expanding Horizontal Accordion (min(78svh, 600px)) */}
        <div className="hidden lg:flex flex-row gap-4 items-stretch h-[min(78svh,620px)] w-full rv stagger-1">
          {PROJECTS.map((project) => {
            const isActive = activeId === project.id;

            return (
              <div
                key={project.id}
                data-cursor="view"
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                aria-label={`Project: ${project.title}`}
                onClick={() => setActiveId(project.id)}
                onFocus={() => setActiveId(project.id)}
                className={`relative rounded-3xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] border border-[rgba(13,13,13,0.1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d0d0d] ${
                  isActive
                    ? 'flex-[8] bg-white shadow-2xl p-8 cursor-default'
                    : 'flex-[1] bg-white/70 hover:bg-white/95 cursor-pointer p-6 flex flex-col justify-between items-center'
                }`}
              >
                {isActive ? (
                  /* Expanded Panel View */
                  <div className="w-full h-full flex flex-col md:flex-row gap-8 items-stretch justify-between animate-[fadeIn_0.5s_ease-out]">
                    {/* Left: Project Details */}
                    <div className="flex-[5] flex flex-col justify-between overflow-y-auto pr-2">
                      <div>
                        {/* Kicker & Number */}
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <span className="font-mono text-xs uppercase tracking-widest text-[#77756f]">
                            {project.number} — {project.kicker}
                          </span>
                          <span className="w-2.5 h-2.5 rounded-full bg-[#0d0d0d]" />
                        </div>

                        {/* Title */}
                        <h3 className="heading-primary text-3xl sm:text-4xl text-[#0d0d0d] mb-4">
                          {project.title}
                        </h3>

                        {/* Verbatim Resume Description */}
                        <p className="text-sm sm:text-base text-[#3a3a3a] leading-relaxed mb-6 font-normal">
                          {project.description}
                        </p>

                        {/* 2-Column Key Highlights */}
                        <div className="mb-6">
                          <h4 className="font-mono text-xs text-[#77756f] uppercase tracking-wider mb-3">
                            Key Engineering Features
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#222]">
                            {project.features.map((feature, fIdx) => (
                              <li key={fIdx} className="flex items-start gap-2 bg-[#f4f2ee] p-2.5 rounded-xl border border-[rgba(13,13,13,0.06)]">
                                <span className="text-[#0d0d0d] font-mono mt-0.5">•</span>
                                <span className="leading-tight">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Bottom Footer: Tech chips + GitHub Link */}
                      <div className="pt-4 border-t border-[rgba(13,13,13,0.08)] flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-full text-xs font-mono bg-[#f4f2ee] text-[#0d0d0d] border border-[rgba(13,13,13,0.08)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-pill-primary text-xs !py-2.5 !px-5 inline-flex items-center gap-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span>View on GitHub</span>
                            <span className="font-mono text-xs">↗</span>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Right: Illustrative Mini-UI (pure CSS/JSX grayscale) */}
                    <div className="flex-[6] rounded-2xl bg-[#0d0d0d] text-[#f4f2ee] p-6 flex flex-col justify-between overflow-hidden shadow-inner relative border border-[#262626]">
                      {/* Top Header */}
                      <div className="flex items-center justify-between border-b border-[#262626] pb-3 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                          <span className="ml-2 font-mono text-[10px] text-[#77756f]">
                            {project.repoName} — sandbox
                          </span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase bg-[#1f1f1f] text-[#a9a6a0] border border-[#333]">
                          Illustrative UI
                        </span>
                      </div>

                      {/* Mini-UI Canvas */}
                      <div className="flex-1 overflow-y-auto">
                        {project.mockupType === 'email-classifier' ? (
                          <EmailClassifierMockup />
                        ) : project.mockupType === 'medtrack' ? (
                          <MedTrackMockup />
                        ) : (
                          <AlloyMarketplaceMockup />
                        )}
                      </div>

                      {/* Footer Badge */}
                      <div className="border-t border-[#262626] pt-3 mt-3 flex items-center justify-between text-[10px] font-mono text-[#77756f]">
                        <span>Engineered by Saanvi Aggarwal</span>
                        <span>{project.kicker}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Collapsed Spine View */
                  <div className="w-full h-full flex flex-col justify-between items-center py-4 select-none">
                    <span className="font-mono text-sm font-bold text-[#77756f]">
                      {project.number}
                    </span>

                    <div className="[writing-mode:vertical-rl] transform rotate-180 font-sans font-bold text-lg tracking-tight text-[#0d0d0d] whitespace-nowrap">
                      {project.title}
                    </div>

                    <div className="w-8 h-8 rounded-full border border-[rgba(13,13,13,0.2)] flex items-center justify-center font-mono text-sm text-[#0d0d0d] transition-transform duration-300 group-hover:scale-110">
                      +
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Vertical Accordion */}
        <div className="flex lg:hidden flex-col gap-5 rv stagger-1">
          {PROJECTS.map((project) => {
            const isOpen = activeId === project.id;

            return (
              <div
                key={project.id}
                className="card-clean overflow-hidden border border-[rgba(13,13,13,0.1)] bg-white"
              >
                {/* Header Toggle */}
                <button
                  onClick={() => setActiveId(isOpen ? '' : project.id)}
                  className="w-full p-6 flex items-center justify-between text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[#77756f]">
                      {project.number}
                    </span>
                    <h3 className="font-sans font-bold text-xl text-[#0d0d0d]">
                      {project.title}
                    </h3>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full border border-[rgba(13,13,13,0.15)] flex items-center justify-center font-mono text-sm transition-transform duration-300 ${
                      isOpen ? 'rotate-45 bg-[#0d0d0d] text-white' : 'rotate-0 text-[#0d0d0d]'
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Collapsible Content */}
                {isOpen && (
                  <div className="p-6 pt-0 border-t border-[rgba(13,13,13,0.06)] space-y-6">
                    <p className="text-sm text-[#3a3a3a] leading-relaxed pt-4">
                      {project.description}
                    </p>

                    <div className="space-y-2">
                      <h4 className="font-mono text-xs text-[#77756f] uppercase tracking-wider">
                        Key Features
                      </h4>
                      <ul className="space-y-1.5 text-xs text-[#3a3a3a]">
                        {project.features.map((f, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-mono text-[#0d0d0d]">•</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Illustrative UI Preview */}
                    <div className="rounded-2xl bg-[#0d0d0d] text-[#f4f2ee] p-4 text-xs font-mono">
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#262626] text-[10px] text-[#77756f]">
                        <span>Illustrative UI Preview</span>
                        <span>{project.repoName}</span>
                      </div>
                      {project.mockupType === 'email-classifier' ? (
                        <EmailClassifierMockup />
                      ) : project.mockupType === 'medtrack' ? (
                        <MedTrackMockup />
                      ) : (
                        <AlloyMarketplaceMockup />
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-[#f4f2ee] text-[#0d0d0d]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-pill-primary text-xs !py-2 !px-4"
                        >
                          <span>GitHub</span>
                          <span className="ml-1 font-mono">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.98);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}

// 1. Grayscale Interactive Mockup for AI Email Priority Classifier (TF-IDF + Logistic Regression + Streamlit)
function EmailClassifierMockup() {
  const [selectedPriority, setSelectedPriority] = useState<'High' | 'Medium' | 'Low'>('High');

  const emails = [
    {
      id: 1,
      sender: 'hr@techcorp.io',
      subject: 'URGENT: Internship Interview Confirmation Required Today',
      priority: 'High' as const,
      score: '0.94',
      tokens: ['urgent', 'interview', 'confirmation', 'required', 'today'],
    },
    {
      id: 2,
      sender: 'team@university.edu',
      subject: 'Project Review Schedule & Sprint Feedback Notes',
      priority: 'Medium' as const,
      score: '0.78',
      tokens: ['project', 'review', 'schedule', 'sprint', 'feedback'],
    },
    {
      id: 3,
      sender: 'digest@ai-weekly.org',
      subject: 'Monthly Newsletter: Curated ML & Data Science Reads',
      priority: 'Low' as const,
      score: '0.86',
      tokens: ['monthly', 'newsletter', 'digest', 'curated', 'reads'],
    },
  ];

  const activeEmail = emails.find((e) => e.priority === selectedPriority) || emails[0];

  return (
    <div className="space-y-3.5 font-mono text-xs">
      {/* Streamlit App Bar */}
      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#141414] border border-[#2b2b2b] text-[10px]">
        <span className="text-[#f4f2ee] font-semibold">Streamlit · Priority Classifier</span>
        <span className="px-2 py-0.5 rounded bg-[#14532d] text-[#86efac] font-bold">
          TF-IDF + LOGREG
        </span>
      </div>

      {/* Priority Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {(['High', 'Medium', 'Low'] as const).map((level) => (
          <button
            key={level}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedPriority(level);
            }}
            className={`px-3 py-1 rounded-md text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
              selectedPriority === level
                ? 'bg-white text-[#0d0d0d] font-bold'
                : 'bg-[#1a1a1a] text-[#a9a6a0] hover:text-white'
            }`}
          >
            {level} Priority
          </button>
        ))}
      </div>

      {/* Selected Email Card */}
      <div className="p-3.5 rounded-xl bg-[#141414] border border-[#2b2b2b] space-y-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[10px] text-[#77756f] truncate">
            FROM: {activeEmail.sender}
          </span>
          <span className="px-2 py-0.5 rounded text-[9px] bg-white/10 text-white font-bold shrink-0">
            LOGREG P: {activeEmail.score}
          </span>
        </div>

        <p className="font-sans font-medium text-sm text-[#f4f2ee]">
          {activeEmail.subject}
        </p>

        {/* TF-IDF Token Extraction Pipeline */}
        <div>
          <span className="text-[9px] text-[#77756f] uppercase block mb-1">
            TF-IDF Weighted Tokens:
          </span>
          <div className="flex flex-wrap gap-1">
            {activeEmail.tokens.map((token, tIdx) => (
              <span
                key={tIdx}
                className="px-1.5 py-0.5 rounded bg-[#222222] text-[#d4d4d4] text-[9px] border border-[#333]"
              >
                #{token}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Grayscale Interactive Mockup for MedTrack (Java Swing + JDBC + MariaDB + FEFO)
function MedTrackMockup() {
  const [view, setView] = useState<'all' | 'fefo' | 'alerts'>('fefo');

  const batches = [
    { batch: 'B-204', name: 'Amoxicillin 500mg', expiry: '2026-12-28', qty: 14, alert: 'LOW STOCK' },
    { batch: 'B-189', name: 'Paracetamol 650mg', expiry: '2027-01-15', qty: 42, alert: 'FEFO NEXT' },
    { batch: 'B-312', name: 'Cetirizine 10mg', expiry: '2027-03-04', qty: 8, alert: 'LOW STOCK' },
    { batch: 'B-401', name: 'Azithromycin 250mg', expiry: '2027-08-20', qty: 110, alert: 'OPTIMAL' },
  ];

  const visibleBatches =
    view === 'alerts'
      ? batches.filter((b) => b.qty < 20)
      : view === 'fefo'
      ? [...batches].sort((a, b) => a.expiry.localeCompare(b.expiry))
      : batches;

  return (
    <div className="space-y-3 font-mono text-xs">
      {/* Mode Switcher */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {[
            { id: 'fefo' as const, label: 'FEFO Order' },
            { id: 'alerts' as const, label: 'Low Stock' },
            { id: 'all' as const, label: 'All Batches' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setView(tab.id);
              }}
              className={`px-2.5 py-1 rounded-md text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                view === tab.id
                  ? 'bg-white text-[#0d0d0d] font-bold'
                  : 'bg-[#1a1a1a] text-[#a9a6a0] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="text-[9px] text-[#77756f] hidden sm:inline">JDBC · MariaDB</span>
      </div>

      {/* Batch & Expiry Table */}
      <div className="border border-[#222] rounded-lg overflow-hidden bg-[#111]">
        <table className="w-full text-[10px] text-left">
          <thead className="bg-[#1a1a1a] text-[#77756f] border-b border-[#222]">
            <tr>
              <th className="p-2">BATCH</th>
              <th className="p-2">MEDICINE</th>
              <th className="p-2">EXPIRY</th>
              <th className="p-2">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1e1e1e]">
            {visibleBatches.map((item) => (
              <tr key={item.batch} className="hover:bg-[#181818] transition-colors">
                <td className="p-2 text-[#a9a6a0]">{item.batch}</td>
                <td className="p-2 text-[#f4f2ee] font-medium truncate max-w-[125px]">
                  {item.name}
                </td>
                <td className="p-2 text-[#a9a6a0] tabular-nums">{item.expiry}</td>
                <td className="p-2">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                      item.alert === 'LOW STOCK'
                        ? 'bg-[#7f1d1d] text-[#fecaca]'
                        : item.alert === 'FEFO NEXT'
                        ? 'bg-[#78350f] text-[#fde68a]'
                        : 'bg-[#14532d] text-[#86efac]'
                    }`}
                  >
                    {item.alert} ({item.qty})
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Purchase & Sale Tracking Footer */}
      <div className="p-2 rounded bg-[#161616] text-[9px] text-[#77756f] border border-[#262626] flex items-center justify-between">
        <span>ALLOCATION: First-Expired, First-Out (FEFO)</span>
        <span className="text-[#a9a6a0]">PURCHASE &amp; SALE LOG ACTIVE</span>
      </div>
    </div>
  );
}

// 3. Grayscale Interactive Mockup for ALLOY – AI Creator Marketplace
function AlloyMarketplaceMockup() {
  const [activeTab, setActiveTab] = useState<'creators' | 'briefs'>('creators');

  const creators = [
    {
      handle: '@synth.studio',
      specialty: 'AI Video & Motion',
      match: '96% Match',
      deliverable: 'Product Launch Reels · Gen-AI',
    },
    {
      handle: '@prompt.craft',
      specialty: 'Brand Visual Systems',
      match: '92% Match',
      deliverable: 'Campaign Keyframes · Ad Sets',
    },
  ];

  const briefs = [
    {
      brand: 'D2C Tech Launch',
      scope: '3x AI Product Teasers',
      status: 'OPEN BRIEF',
    },
    {
      brand: 'Creative Agency Q1',
      scope: 'Creator Retainer · AI Content',
      status: 'MATCHING',
    },
  ];

  return (
    <div className="space-y-3 font-mono text-xs">
      {/* Header & Tabs */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveTab('creators');
            }}
            className={`px-2.5 py-1 rounded-md text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'creators'
                ? 'bg-white text-[#0d0d0d] font-bold'
                : 'bg-[#1a1a1a] text-[#a9a6a0] hover:text-white'
            }`}
          >
            AI Creators
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveTab('briefs');
            }}
            className={`px-2.5 py-1 rounded-md text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'briefs'
                ? 'bg-white text-[#0d0d0d] font-bold'
                : 'bg-[#1a1a1a] text-[#a9a6a0] hover:text-white'
            }`}
          >
            Brand Briefs
          </button>
        </div>
        <span className="text-[9px] text-[#77756f]">TEAM PILRS</span>
      </div>

      {/* Marketplace Cards */}
      <div className="space-y-2">
        {activeTab === 'creators'
          ? creators.map((creator) => (
              <div
                key={creator.handle}
                className="p-3 rounded-xl bg-[#141414] border border-[#2b2b2b] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[#f4f2ee] font-bold text-xs">{creator.handle}</span>
                    <span className="text-[9px] text-[#77756f]">{creator.specialty}</span>
                  </div>
                  <p className="text-[10px] text-[#a9a6a0] mt-1 truncate">{creator.deliverable}</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-white/10 text-white text-[9px] font-bold shrink-0">
                  {creator.match}
                </span>
              </div>
            ))
          : briefs.map((brief) => (
              <div
                key={brief.brand}
                className="p-3 rounded-xl bg-[#141414] border border-[#2b2b2b] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="text-[#f4f2ee] font-bold text-xs block">{brief.brand}</span>
                  <p className="text-[10px] text-[#a9a6a0] mt-1 truncate">{brief.scope}</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#14532d] text-[#86efac] text-[9px] font-bold shrink-0">
                  {brief.status}
                </span>
              </div>
            ))}
      </div>

      {/* Prototype Status Strip */}
      <div className="flex items-center justify-between text-[9px] text-[#77756f] border-t border-[#262626] pt-2">
        <span>Campaign-First Workflows · Groq LLaMA Matching</span>
        <span className="text-[#f4f2ee] font-bold">REACT · SUPABASE</span>
      </div>
    </div>
  );
}

