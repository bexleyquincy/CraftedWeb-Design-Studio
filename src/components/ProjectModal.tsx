import React, { useEffect, useState } from 'react';
import { ArrowRight, Layers, Monitor, X } from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onOpenContact: (platform?: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onOpenContact,
}) => {
  const [showCompanion, setShowCompanion] = useState(false);

  useEffect(() => {
    setShowCompanion(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const activeImageUrl =
    showCompanion && project.companionImageUrl
      ? project.companionImageUrl
      : project.imageUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-[#10192B] border border-[#202E43] rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-100"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:px-6 border-b border-[#202E43] flex items-center justify-between gap-4 bg-[#152033]">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="px-2 py-0.5 rounded bg-blue-600/20 border border-blue-500/30 text-[10px] font-bold uppercase tracking-wider text-blue-300">
                {project.platform}
              </span>
              <span className="text-[11px] font-bold tracking-wider uppercase text-blue-400 truncate">
                {project.category}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold font-heading text-white truncate">
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.companionImageUrl && (
              <button
                type="button"
                onClick={() => setShowCompanion(!showCompanion)}
                className="px-3 py-1.5 rounded-lg bg-[#202E43] hover:bg-blue-600 text-xs font-semibold text-slate-200 hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                {showCompanion ? (
                  <>
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Primary View</span>
                  </>
                ) : (
                  <>
                    <Layers className="w-3.5 h-3.5" />
                    <span>{project.companionLabel || 'Alternate View'}</span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-[#202E43] transition-colors cursor-pointer"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          <div className="rounded-xl overflow-hidden border border-[#202E43] bg-[#0A101D] shadow-inner flex items-center justify-center p-2">
            <img
              src={activeImageUrl}
              alt={project.title}
              className="w-full max-h-[60vh] object-contain mx-auto rounded-lg"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="md:col-span-2 space-y-3">
              <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400">
                Project Overview &amp; Design Results
              </h4>
              <p className="text-sm text-slate-200 leading-relaxed">
                {project.overview || project.description}
              </p>
              {project.details && (
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.details}
                </p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-[#152033] border border-[#202E43] space-y-3">
              <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400">
                Platform &amp; Scope
              </h4>
              <div className="text-xs font-bold text-white">
                Built on {project.platform}
              </div>
              <p className="text-xs text-blue-300 leading-relaxed">
                {project.services}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const targetPlatform =
                      project.platform === 'Wix'
                        ? 'Wix & Wix Studio'
                        : project.platform;
                    onClose();
                    onOpenContact(targetPlatform);
                  }}
                  className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request a Similar Site</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
