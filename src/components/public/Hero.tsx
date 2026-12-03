import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Download,
  FileText,
  GraduationCap,
  Layers,
  Star,
} from 'lucide-react';

export const Hero: React.FC = () => {
  const {
    setActiveView,
    projects,
    csNotes,
    siteContent,
    setSelectedProject,
    setSelectedNoteSubjectFilter,
  } = useApp();

  const home = siteContent.home;
  const featuredProjects = projects.filter((p) => p.status === 'published').slice(0, 3);
  const featuredNotes = csNotes.filter((n) => n.status === 'published').slice(0, 4);

  const statColors = ['text-blue-700', 'text-emerald-600', 'text-slate-900', 'text-indigo-700'];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Banner */}
      <section className="relative bg-white border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold tracking-wide uppercase">
                <GraduationCap className="w-4 h-4" />
                <span>{home.heroBadge}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                {home.heroHeadline}{' '}
                <span className="text-blue-700">{home.heroHighlight}</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                {home.heroSubtext}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => setActiveView('projects')}
                  className="px-6 py-3.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold flex items-center gap-2 shadow-sm transition-colors"
                >
                  <span>{home.primaryCtaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setSelectedNoteSubjectFilter('All');
                    setActiveView('cs-notes');
                  }}
                  className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold flex items-center gap-2 shadow-sm transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{home.secondaryCtaText}</span>
                </button>
                <button
                  onClick={() => setActiveView('interview-prep')}
                  className="px-5 py-3.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors"
                >
                  {home.tertiaryCtaText}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 max-w-lg text-xs text-slate-600 font-medium">
                {home.checklist.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Portal Cards */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl border border-slate-800 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {home.quickAccessTitle}
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold">
                    {home.quickAccessBadge}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setActiveView('projects')}
                    className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 text-left transition-all group"
                  >
                    <Code2 className="w-5 h-5 text-blue-400 mb-2.5" />
                    <div className="text-sm font-bold text-white group-hover:text-blue-300">
                      {siteContent.header.navProjects}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {projects.filter((p) => p.status === 'published').length}+ verified builds
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedNoteSubjectFilter('All');
                      setActiveView('cs-notes');
                    }}
                    className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 text-left transition-all group"
                  >
                    <BookOpen className="w-5 h-5 text-emerald-400 mb-2.5" />
                    <div className="text-sm font-bold text-white group-hover:text-emerald-300">
                      {siteContent.header.navCsNotes}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {csNotes.filter((n) => n.status === 'published').length} curated guides
                    </div>
                  </button>

                  <button
                    onClick={() => setActiveView('interview-prep')}
                    className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 text-left transition-all group"
                  >
                    <Layers className="w-5 h-5 text-amber-400 mb-2.5" />
                    <div className="text-sm font-bold text-white group-hover:text-amber-300">
                      {siteContent.header.navInterview}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">HR & Tech banks</div>
                  </button>

                  <button
                    onClick={() => setActiveView('jobs')}
                    className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 text-left transition-all group"
                  >
                    <Briefcase className="w-5 h-5 text-violet-400 mb-2.5" />
                    <div className="text-sm font-bold text-white group-hover:text-violet-300">
                      {siteContent.header.navJobs}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Private IT & PSUs</div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Metrics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {home.stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-5 text-center shadow-xs"
            >
              <div className={`text-2xl sm:text-3xl font-extrabold ${statColors[idx % statColors.length]}`}>
                {stat.value}
              </div>
              <div className="text-xs font-medium text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured CS Notes Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              {home.featuredNotesEyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              {home.featuredNotesHeading}
            </h2>
          </div>
          <button
            onClick={() => {
              setSelectedNoteSubjectFilter('All');
              setActiveView('cs-notes');
            }}
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 flex items-center gap-1"
          >
            <span>Explore All CS Notes</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredNotes.map((note) => (
            <div
              key={note.id}
              onClick={() => {
                setSelectedNoteSubjectFilter(note.subject);
                setActiveView('cs-notes');
              }}
              className="cursor-pointer bg-white rounded-2xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-blue-50 text-blue-700">
                    {note.level}
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">{note.pages} pages</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                  {note.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                  {note.summary}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1 font-medium text-slate-700">
                  <FileText className="w-3.5 h-3.5 text-blue-600" />
                  {note.subject.split(' ')[0]}
                </span>
                <span className="flex items-center gap-1">
                  <Download className="w-3.5 h-3.5" />
                  {note.downloads.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Academic Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              {home.featuredProjectsEyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              {home.featuredProjectsHeading}
            </h2>
          </div>
          <button
            onClick={() => setActiveView('projects')}
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 flex items-center gap-1"
          >
            <span>View Full Marketplace</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
            >
              <div
                className={`bg-gradient-to-br ${project.thumbnailColor} p-6 text-white flex flex-col justify-between h-36`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold bg-white/15 backdrop-blur-xs px-2.5 py-1 rounded-md">
                    {project.category}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-md ${
                      project.isPremium ? 'bg-amber-400 text-slate-950' : 'bg-emerald-400 text-slate-950'
                    }`}
                  >
                    {project.isPremium ? 'Premium' : 'Free'}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-amber-300">
                  <Star className="w-3.5 h-3.5 fill-amber-300" />
                  <span>{project.rating}</span>
                  <span className="text-white/75">({project.reviewCount} reviews)</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {project.tagline}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-lg font-extrabold text-slate-900">
                    {project.isPremium ? (
                      `₹${project.price.toLocaleString('en-IN')}`
                    ) : (
                      <span className="text-emerald-600">FREE</span>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
