import React from 'react';
import { useApp } from '../../context/AppContext';

interface PolicyViewsProps {
  policy: 'privacy' | 'terms' | 'refund';
}

export const PolicyViews: React.FC<PolicyViewsProps> = ({ policy }) => {
  const { setActiveView, siteContent } = useApp();

  const mapped = {
    privacy: {
      title: siteContent.policies.privacyTitle,
      body: siteContent.policies.privacyBody,
    },
    terms: {
      title: siteContent.policies.termsTitle,
      body: siteContent.policies.termsBody,
    },
    refund: {
      title: siteContent.policies.refundTitle,
      body: siteContent.policies.refundBody,
    },
  }[policy];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Legal & Compliance
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {mapped.title}
          </h1>
        </div>

        <div className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
          {mapped.body}
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Managed dynamically via EduVeyra Admin CMS</span>
          <button
            onClick={() => setActiveView('home')}
            className="text-blue-700 font-semibold hover:underline"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
};
