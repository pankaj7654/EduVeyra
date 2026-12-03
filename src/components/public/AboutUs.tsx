import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Code2,
  Compass,
  GraduationCap,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';

const PILLAR_ICONS = [
  { Icon: Code2, color: 'text-blue-700 bg-blue-50' },
  { Icon: BookOpen, color: 'text-emerald-700 bg-emerald-50' },
  { Icon: GraduationCap, color: 'text-amber-700 bg-amber-50' },
  { Icon: Briefcase, color: 'text-indigo-700 bg-indigo-50' },
];

export const AboutUs: React.FC = () => {
  const { setActiveView, setSelectedNoteSubjectFilter, siteContent } = useApp();
  const about = siteContent.about;

  return (
    <div className="space-y-14 pb-16">
      {/* About Us Page Header Banner */}
      <section className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-400/20 px-3 py-1 rounded-lg">
              <Users className="w-3.5 h-3.5" />
              <span>{about.badge}</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {about.headline}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {about.subtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setActiveView('projects')}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <span>Explore Academic Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setSelectedNoteSubjectFilter('All');
                  setActiveView('cs-notes');
                }}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold transition-colors"
              >
                Open CS Notes Library
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Impact Stats */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 -mt-20 relative z-10">
          {about.stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md text-center"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-700">{stat.value}</div>
              <div className="text-xs font-semibold text-slate-600 mt-1">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">{about.missionTitle}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{about.missionText}</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">{about.visionTitle}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{about.visionText}</p>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Platform Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {about.pillarsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {about.pillars.map((pillar, idx) => {
              const style = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              const Icon = style.Icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3 hover:border-blue-200 transition-colors"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${style.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Story Section */}
        <section className="bg-slate-50 rounded-2xl border border-slate-200 p-7 sm:p-10 space-y-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{about.storyTitle}</h2>
          <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">{about.storyText}</p>
        </section>

        {/* CTA Banner */}
        <section className="bg-slate-900 text-white rounded-2xl p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>{about.ctaBadge}</span>
            </div>
            <h3 className="text-xl font-extrabold">{about.ctaHeadline}</h3>
            <p className="text-xs sm:text-sm text-slate-300">{about.ctaSubtext}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => {
                setSelectedNoteSubjectFilter('All');
                setActiveView('cs-notes');
              }}
              className="px-5 py-2.5 rounded-xl bg-white text-slate-900 text-xs font-bold hover:bg-slate-100 transition-colors"
            >
              Explore CS Notes
            </button>
            <button
              onClick={() => setActiveView('support')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-500 transition-colors"
            >
              Contact Support
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
