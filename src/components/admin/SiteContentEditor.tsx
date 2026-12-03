import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SiteContent } from '../../types';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  FileText,
  Globe,
  Home,
  Info,
  Layout,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
} from 'lucide-react';

type CmsSection = 'header' | 'home' | 'about' | 'cs-notes-page' | 'pages' | 'footer';

export const SiteContentEditor: React.FC = () => {
  const { siteContent, updateSiteContent, resetSiteContent } = useApp();
  const [draft, setDraft] = useState<SiteContent>(siteContent);
  const [section, setSection] = useState<CmsSection>('about');

  useEffect(() => {
    setDraft(siteContent);
  }, [siteContent]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteContent(draft);
  };

  return (
    <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Global Website Text, Header & About Us CMS
          </h2>
          <p className="text-xs text-slate-500">
            Update any heading, paragraph, navigation label, About Us content, contact detail, or legal policy across the entire site.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={resetSiteContent}
            className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save & Publish Live</span>
          </button>
        </div>
      </div>

      {/* Sub-Section Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-semibold">
        {[
          { id: 'about', label: 'About Us Page', icon: Info },
          { id: 'cs-notes-page', label: 'CS Notes Page & Tabs', icon: BookOpen },
          { id: 'header', label: 'Header & Navigation', icon: Layout },
          { id: 'home', label: 'Home & Hero', icon: Home },
          { id: 'pages', label: 'All Page Headers & Contact', icon: Globe },
          { id: 'footer', label: 'Footer & Legal Policies', icon: FileText },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id as CmsSection)}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors ${
                section === item.id
                  ? 'bg-white text-blue-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* ABOUT US CMS */}
      {section === 'about' && (
        <div className="space-y-5 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Header Badge</label>
              <input
                type="text"
                value={draft.about.badge}
                onChange={(e) => setDraft({ ...draft, about: { ...draft.about, badge: e.target.value } })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Pillars Section Heading</label>
              <input
                type="text"
                value={draft.about.pillarsHeading}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, pillarsHeading: e.target.value } })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">About Us Main Headline</label>
            <input
              type="text"
              value={draft.about.headline}
              onChange={(e) =>
                setDraft({ ...draft, about: { ...draft.about, headline: e.target.value } })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">About Us Subtitle</label>
            <textarea
              rows={2}
              value={draft.about.subtitle}
              onChange={(e) =>
                setDraft({ ...draft, about: { ...draft.about, subtitle: e.target.value } })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="font-bold text-slate-900">Mission Card</div>
              <input
                type="text"
                value={draft.about.missionTitle}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, missionTitle: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              />
              <textarea
                rows={3}
                value={draft.about.missionText}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, missionText: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="font-bold text-slate-900">Vision Card</div>
              <input
                type="text"
                value={draft.about.visionTitle}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, visionTitle: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              />
              <textarea
                rows={3}
                value={draft.about.visionText}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, visionText: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              />
            </div>
          </div>

          {/* 4 Impact Stats */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="font-bold text-slate-900">About Us Impact Metrics (4 Cards)</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {draft.about.stats.map((st, idx) => (
                <div key={idx} className="space-y-1.5 bg-white p-3 rounded-lg border border-slate-200">
                  <input
                    type="text"
                    value={st.value}
                    onChange={(e) => {
                      const next = [...draft.about.stats] as SiteContent['about']['stats'];
                      next[idx] = { ...next[idx], value: e.target.value };
                      setDraft({ ...draft, about: { ...draft.about, stats: next } });
                    }}
                    placeholder="Value"
                    className="w-full px-2.5 py-1.5 rounded border border-slate-200 font-bold"
                  />
                  <input
                    type="text"
                    value={st.label}
                    onChange={(e) => {
                      const next = [...draft.about.stats] as SiteContent['about']['stats'];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setDraft({ ...draft, about: { ...draft.about, stats: next } });
                    }}
                    placeholder="Label"
                    className="w-full px-2.5 py-1.5 rounded border border-slate-200"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 4 Core Pillars */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="font-bold text-slate-900">Core Platform Pillars (4 Cards)</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {draft.about.pillars.map((pl, idx) => (
                <div key={idx} className="space-y-2 bg-white p-3.5 rounded-xl border border-slate-200">
                  <input
                    type="text"
                    value={pl.title}
                    onChange={(e) => {
                      const next = [...draft.about.pillars] as SiteContent['about']['pillars'];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setDraft({ ...draft, about: { ...draft.about, pillars: next } });
                    }}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 font-bold"
                  />
                  <textarea
                    rows={2}
                    value={pl.description}
                    onChange={(e) => {
                      const next = [...draft.about.pillars] as SiteContent['about']['pillars'];
                      next[idx] = { ...next[idx], description: e.target.value };
                      setDraft({ ...draft, about: { ...draft.about, pillars: next } });
                    }}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Story & CTA */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block font-bold text-slate-700">Story Heading</label>
              <input
                type="text"
                value={draft.about.storyTitle}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, storyTitle: e.target.value } })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
              />
              <label className="block font-bold text-slate-700 pt-1">Story Content</label>
              <textarea
                rows={4}
                value={draft.about.storyText}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, storyText: e.target.value } })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-bold text-slate-700">Bottom CTA Badge</label>
              <input
                type="text"
                value={draft.about.ctaBadge}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, ctaBadge: e.target.value } })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
              />
              <label className="block font-bold text-slate-700 pt-1">Bottom CTA Headline</label>
              <input
                type="text"
                value={draft.about.ctaHeadline}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, ctaHeadline: e.target.value } })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
              />
              <label className="block font-bold text-slate-700 pt-1">Bottom CTA Subtext</label>
              <textarea
                rows={2}
                value={draft.about.ctaSubtext}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, ctaSubtext: e.target.value } })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
              />
            </div>
          </div>
        </div>
      )}

      {/* HEADER & NAVIGATION CMS */}
      {section === 'header' && (
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Brand Prefix</label>
              <input
                type="text"
                value={draft.header.brandPrefix}
                onChange={(e) =>
                  setDraft({ ...draft, header: { ...draft.header, brandPrefix: e.target.value } })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Brand Accent Word</label>
              <input
                type="text"
                value={draft.header.brandHighlight}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    header: { ...draft.header, brandHighlight: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Platform Tagline</label>
              <input
                type="text"
                value={draft.header.tagline}
                onChange={(e) =>
                  setDraft({ ...draft, header: { ...draft.header, tagline: e.target.value } })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="font-bold text-slate-900">Top Header Navigation Link Labels</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-500 mb-1">1st Link (Projects)</label>
                <input
                  type="text"
                  value={draft.header.navProjects}
                  onChange={(e) =>
                    setDraft({ ...draft, header: { ...draft.header, navProjects: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-500 mb-1">2nd Link (Interview Prep)</label>
                <input
                  type="text"
                  value={draft.header.navInterview}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      header: { ...draft.header, navInterview: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-500 mb-1">3rd Link (CS Notes)</label>
                <input
                  type="text"
                  value={draft.header.navCsNotes}
                  onChange={(e) =>
                    setDraft({ ...draft, header: { ...draft.header, navCsNotes: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-500 mb-1">4th Link (Jobs)</label>
                <input
                  type="text"
                  value={draft.header.navJobs}
                  onChange={(e) =>
                    setDraft({ ...draft, header: { ...draft.header, navJobs: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-500 mb-1">5th Link (About Us)</label>
                <input
                  type="text"
                  value={draft.header.navAbout}
                  onChange={(e) =>
                    setDraft({ ...draft, header: { ...draft.header, navAbout: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-500 mb-1">6th Link (Support)</label>
                <input
                  type="text"
                  value={draft.header.navSupport}
                  onChange={(e) =>
                    setDraft({ ...draft, header: { ...draft.header, navSupport: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Login Button Label</label>
              <input
                type="text"
                value={draft.header.loginButtonText}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    header: { ...draft.header, loginButtonText: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Register Button Label</label>
              <input
                type="text"
                value={draft.header.registerButtonText}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    header: { ...draft.header, registerButtonText: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
          </div>
        </div>
      )}

      {/* HOME & HERO CMS */}
      {section === 'home' && (
        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Hero Badge</label>
            <input
              type="text"
              value={draft.home.heroBadge}
              onChange={(e) =>
                setDraft({ ...draft, home: { ...draft.home, heroBadge: e.target.value } })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Hero Headline</label>
              <input
                type="text"
                value={draft.home.heroHeadline}
                onChange={(e) =>
                  setDraft({ ...draft, home: { ...draft.home, heroHeadline: e.target.value } })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Hero Accent Word</label>
              <input
                type="text"
                value={draft.home.heroHighlight}
                onChange={(e) =>
                  setDraft({ ...draft, home: { ...draft.home, heroHighlight: e.target.value } })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Hero Subtext</label>
            <textarea
              rows={2}
              value={draft.home.heroSubtext}
              onChange={(e) =>
                setDraft({ ...draft, home: { ...draft.home, heroSubtext: e.target.value } })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Primary CTA</label>
              <input
                type="text"
                value={draft.home.primaryCtaText}
                onChange={(e) =>
                  setDraft({ ...draft, home: { ...draft.home, primaryCtaText: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Secondary CTA</label>
              <input
                type="text"
                value={draft.home.secondaryCtaText}
                onChange={(e) =>
                  setDraft({ ...draft, home: { ...draft.home, secondaryCtaText: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Tertiary CTA</label>
              <input
                type="text"
                value={draft.home.tertiaryCtaText}
                onChange={(e) =>
                  setDraft({ ...draft, home: { ...draft.home, tertiaryCtaText: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="font-bold text-slate-900">Home Page Stat Counters</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {draft.home.stats.map((st, idx) => (
                <div key={idx} className="space-y-1.5 bg-white p-3 rounded-lg border border-slate-200">
                  <input
                    type="text"
                    value={st.value}
                    onChange={(e) => {
                      const next = [...draft.home.stats] as SiteContent['home']['stats'];
                      next[idx] = { ...next[idx], value: e.target.value };
                      setDraft({ ...draft, home: { ...draft.home, stats: next } });
                    }}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-200 font-bold"
                  />
                  <input
                    type="text"
                    value={st.label}
                    onChange={(e) => {
                      const next = [...draft.home.stats] as SiteContent['home']['stats'];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setDraft({ ...draft, home: { ...draft.home, stats: next } });
                    }}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-200"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">CS Notes Section Heading</label>
              <input
                type="text"
                value={draft.home.featuredNotesHeading}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    home: { ...draft.home, featuredNotesHeading: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Projects Section Heading</label>
              <input
                type="text"
                value={draft.home.featuredProjectsHeading}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    home: { ...draft.home, featuredProjectsHeading: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
              />
            </div>
          </div>
        </div>
      )}

      {/* CS NOTES PAGE & DYNAMIC TABS CMS */}
      {section === 'cs-notes-page' && (
        <div className="space-y-5 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="font-bold text-slate-900">CS Notes Page Banner & Hero Copy</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Banner Badge</label>
                <input
                  type="text"
                  value={draft.csNotesPage.badge}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      csNotesPage: { ...draft.csNotesPage, badge: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Page Title</label>
                <input
                  type="text"
                  value={draft.csNotesPage.title}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      csNotesPage: { ...draft.csNotesPage, title: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white font-semibold"
                />
              </div>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Page Subtitle</label>
              <textarea
                rows={2}
                value={draft.csNotesPage.subtitle}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    csNotesPage: { ...draft.csNotesPage, subtitle: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Stat 1 Label</label>
                <input
                  type="text"
                  value={draft.csNotesPage.stat1Label}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      csNotesPage: { ...draft.csNotesPage, stat1Label: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Stat 2 Value</label>
                <input
                  type="text"
                  value={draft.csNotesPage.stat2Value}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      csNotesPage: { ...draft.csNotesPage, stat2Value: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Stat 2 Label</label>
                <input
                  type="text"
                  value={draft.csNotesPage.stat2Label}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      csNotesPage: { ...draft.csNotesPage, stat2Label: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="font-bold text-slate-900">Search, Badges & Action Button Labels</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Search Placeholder</label>
                <input
                  type="text"
                  value={draft.csNotesPage.searchPlaceholder}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      csNotesPage: { ...draft.csNotesPage, searchPlaceholder: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Free Badge Label</label>
                <input
                  type="text"
                  value={draft.csNotesPage.freeBadgeText}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      csNotesPage: { ...draft.csNotesPage, freeBadgeText: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Paid Badge Label</label>
                <input
                  type="text"
                  value={draft.csNotesPage.paidBadgeText}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      csNotesPage: { ...draft.csNotesPage, paidBadgeText: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Free Read Button Text</label>
                <input
                  type="text"
                  value={draft.csNotesPage.readFreeBtnText}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      csNotesPage: { ...draft.csNotesPage, readFreeBtnText: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Paid Unlock Button Text</label>
                <input
                  type="text"
                  value={draft.csNotesPage.unlockPaidBtnText}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      csNotesPage: { ...draft.csNotesPage, unlockPaidBtnText: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Empty State Heading</label>
                <input
                  type="text"
                  value={draft.csNotesPage.emptyTitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      csNotesPage: { ...draft.csNotesPage, emptyTitle: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Empty State Subtext</label>
                <input
                  type="text"
                  value={draft.csNotesPage.emptySubtitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      csNotesPage: { ...draft.csNotesPage, emptySubtitle: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
            </div>
          </div>

          {/* Dynamic Tabs List Manager */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-bold text-slate-900">
                  CS Notes Tabs & Section Descriptions ({draft.csNotesPage.tabs.length} tabs)
                </div>
                <p className="text-[11px] text-slate-500">
                  Add, rename, reorder, remove, or edit the description for any tab shown on the CS Notes page.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const newLabel = `New Topic ${draft.csNotesPage.tabs.length + 1}`;
                  setDraft({
                    ...draft,
                    csNotesPage: {
                      ...draft.csNotesPage,
                      tabs: [
                        ...draft.csNotesPage.tabs,
                        {
                          id: newLabel,
                          label: newLabel,
                          description: 'Curated study notes and revision material for this section.',
                        },
                      ],
                    },
                  });
                }}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Tab</span>
              </button>
            </div>

            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {draft.csNotesPage.tabs.map((tab, idx) => (
                <div
                  key={`${tab.id}_${idx}`}
                  className="p-3 rounded-xl bg-white border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
                >
                  <div className="sm:col-span-3">
                    <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                      Tab Name
                    </label>
                    <input
                      type="text"
                      value={tab.label}
                      onChange={(e) => {
                        const next = [...draft.csNotesPage.tabs];
                        const val = e.target.value;
                        next[idx] = { ...tab, id: idx === 0 && tab.id === 'All' ? 'All' : val, label: val };
                        setDraft({
                          ...draft,
                          csNotesPage: { ...draft.csNotesPage, tabs: next },
                        });
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 font-semibold"
                    />
                  </div>
                  <div className="sm:col-span-7">
                    <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                      Section Short Description
                    </label>
                    <input
                      type="text"
                      value={tab.description}
                      onChange={(e) => {
                        const next = [...draft.csNotesPage.tabs];
                        next[idx] = { ...tab, description: e.target.value };
                        setDraft({
                          ...draft,
                          csNotesPage: { ...draft.csNotesPage, tabs: next },
                        });
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200"
                    />
                  </div>
                  <div className="sm:col-span-2 flex items-center justify-end gap-1 pt-3 sm:pt-4">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => {
                        if (idx === 0) return;
                        const next = [...draft.csNotesPage.tabs];
                        [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                        setDraft({ ...draft, csNotesPage: { ...draft.csNotesPage, tabs: next } });
                      }}
                      className="p-1.5 rounded border border-slate-200 hover:bg-slate-50 disabled:opacity-30"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === draft.csNotesPage.tabs.length - 1}
                      onClick={() => {
                        if (idx === draft.csNotesPage.tabs.length - 1) return;
                        const next = [...draft.csNotesPage.tabs];
                        [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
                        setDraft({ ...draft, csNotesPage: { ...draft.csNotesPage, tabs: next } });
                      }}
                      className="p-1.5 rounded border border-slate-200 hover:bg-slate-50 disabled:opacity-30"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    {tab.id !== 'All' && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = draft.csNotesPage.tabs.filter((_, i) => i !== idx);
                          setDraft({ ...draft, csNotesPage: { ...draft.csNotesPage, tabs: next } });
                        }}
                        className="p-1.5 rounded border border-slate-200 text-rose-600 hover:bg-rose-50"
                        title="Remove Tab"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PAGE HEADERS & CONTACT */}
      {section === 'pages' && (
        <div className="space-y-4 text-xs">
          {[
            {
              label: 'Academic Projects Page Header',
              b: 'projectsBadge' as const,
              t: 'projectsTitle' as const,
              s: 'projectsSubtitle' as const,
            },
            {
              label: 'CS Notes Page Header',
              b: 'csNotesBadge' as const,
              t: 'csNotesTitle' as const,
              s: 'csNotesSubtitle' as const,
            },
            {
              label: 'Interview Preparation Page Header',
              b: 'interviewBadge' as const,
              t: 'interviewTitle' as const,
              s: 'interviewSubtitle' as const,
            },
            {
              label: 'Job Vacancies Page Header',
              b: 'jobsBadge' as const,
              t: 'jobsTitle' as const,
              s: 'jobsSubtitle' as const,
            },
            {
              label: 'Support Center Page Header',
              b: 'supportBadge' as const,
              t: 'supportTitle' as const,
              s: 'supportSubtitle' as const,
            },
          ].map((blk) => (
            <div key={blk.t} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="font-bold text-slate-900">{blk.label}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={draft.pages[blk.b]}
                  onChange={(e) =>
                    setDraft({ ...draft, pages: { ...draft.pages, [blk.b]: e.target.value } })
                  }
                  placeholder="Badge"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
                <input
                  type="text"
                  value={draft.pages[blk.t]}
                  onChange={(e) =>
                    setDraft({ ...draft, pages: { ...draft.pages, [blk.t]: e.target.value } })
                  }
                  placeholder="Title"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white font-semibold"
                />
              </div>
              <textarea
                rows={2}
                value={draft.pages[blk.s]}
                onChange={(e) =>
                  setDraft({ ...draft, pages: { ...draft.pages, [blk.s]: e.target.value } })
                }
                placeholder="Subtitle"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              />
            </div>
          ))}

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="font-bold text-slate-900">Support Contact & Mentor Info</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={draft.pages.supportEmail}
                onChange={(e) =>
                  setDraft({ ...draft, pages: { ...draft.pages, supportEmail: e.target.value } })
                }
                placeholder="Support Email"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              />
              <input
                type="text"
                value={draft.pages.supportPhone}
                onChange={(e) =>
                  setDraft({ ...draft, pages: { ...draft.pages, supportPhone: e.target.value } })
                }
                placeholder="Support Phone"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              />
              <input
                type="text"
                value={draft.pages.supportHours}
                onChange={(e) =>
                  setDraft({ ...draft, pages: { ...draft.pages, supportHours: e.target.value } })
                }
                placeholder="Operating Hours"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* FOOTER & POLICIES */}
      {section === 'footer' && (
        <div className="space-y-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="font-bold text-slate-900">Footer Content</div>
            <textarea
              rows={2}
              value={draft.footer.description}
              onChange={(e) =>
                setDraft({ ...draft, footer: { ...draft.footer, description: e.target.value } })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={draft.footer.copyrightText}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    footer: { ...draft.footer, copyrightText: e.target.value },
                  })
                }
                placeholder="Copyright text"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              />
              <input
                type="text"
                value={draft.footer.bottomNote}
                onChange={(e) =>
                  setDraft({ ...draft, footer: { ...draft.footer, bottomNote: e.target.value } })
                }
                placeholder="Bottom tagline"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-700" />
              <span>Legal & Policy Pages</span>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Privacy Policy</label>
                <textarea
                  rows={3}
                  value={draft.policies.privacyBody}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      policies: { ...draft.policies, privacyBody: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Terms & Conditions</label>
                <textarea
                  rows={3}
                  value={draft.policies.termsBody}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      policies: { ...draft.policies, termsBody: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Refund Policy</label>
                <textarea
                  rows={3}
                  value={draft.policies.refundBody}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      policies: { ...draft.policies, refundBody: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </form>
  );
};
