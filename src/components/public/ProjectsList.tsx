import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Bookmark, Download, Search, Star } from 'lucide-react';

export const ProjectsList: React.FC = () => {
  const { projects, setSelectedProject, savedProjectIds, toggleSaveProject, siteContent } = useApp();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [pricing, setPricing] = useState('All');
  const [sortBy, setSortBy] = useState<'popular' | 'latest' | 'price-low'>('popular');

  const filtered = useMemo(() => {
    const list = projects.filter((p) => {
      if (p.status !== 'published') return false;
      if (category !== 'All' && p.category !== category) return false;
      if (pricing === 'Free' && p.isPremium) return false;
      if (pricing === 'Premium' && !p.isPremium) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.technologies.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'latest') return b.updatedAt.localeCompare(a.updatedAt);
      return b.downloads - a.downloads;
    });
  }, [projects, category, pricing, search, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-blue-800 text-white rounded-2xl p-6 sm:p-10 shadow-lg space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
          {siteContent.pages.projectsBadge}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          {siteContent.pages.projectsTitle}
        </h1>
        <p className="text-sm text-blue-100 max-w-2xl">
          {siteContent.pages.projectsSubtitle}
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects by title or tech stack (Python, PHP, AI, Blockchain)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="md:col-span-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white"
          >
            <option value="All">All Project Types</option>
            <option value="Final-Year Projects">Final-Year Projects</option>
            <option value="Major Projects">Major Projects</option>
            <option value="Minor Projects">Minor Projects</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <select
            value={pricing}
            onChange={(e) => setPricing(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white"
          >
            <option value="All">All Pricing</option>
            <option value="Free">Free Only</option>
            <option value="Premium">Premium</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'popular' | 'latest' | 'price-low')}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white"
          >
            <option value="popular">Most Popular</option>
            <option value="latest">Latest Updated</option>
            <option value="price-low">Price: Low to High</option>
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => {
          const isSaved = savedProjectIds.includes(project.id);
          return (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
            >
              <div
                className={`bg-gradient-to-br ${project.thumbnailColor} p-5 text-white flex flex-col justify-between h-36`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold bg-white/15 px-2.5 py-1 rounded-md">
                    {project.category}
                  </span>
                  <button
                    onClick={() => toggleSaveProject(project.id)}
                    className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors"
                    title="Save project"
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-300 text-amber-300' : ''}`} />
                  </button>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1 font-semibold text-amber-300">
                    <Star className="w-3.5 h-3.5 fill-amber-300" />
                    {project.rating} ({project.reviewCount})
                  </span>
                  <span className="flex items-center gap-1 text-white/80">
                    <Download className="w-3.5 h-3.5" />
                    {project.downloads}
                  </span>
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
                    {project.technologies.map((tech) => (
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
                    Details & Setup
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
