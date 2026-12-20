import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  ArrowRight,
  Shield,
  Layers,
  CheckCircle2,
  Cpu,
  Eye,
  X,
  FileText,
  FlaskConical
} from 'lucide-react';
import type { Project } from '../../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const statusBadgeConfig: Record<string, { label: string; color: string; icon: any }> = {
  'SOC & Threat Lab': {
    label: 'SOC & Threat Detection Lab',
    color: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    icon: Shield
  },
  'Embedded Systems': {
    label: 'Embedded Systems / Arduino',
    color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    icon: Cpu
  }
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const badgeInfo = statusBadgeConfig[project.status] || {
    label: project.status,
    color: 'bg-slate-800 text-slate-300 border-slate-700',
    icon: Layers
  };
  const StatusIcon = badgeInfo.icon;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="group relative flex flex-col rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all duration-300 overflow-hidden shadow-lg shadow-black/40 hover:shadow-2xl hover:shadow-blue-900/10"
      >
        {/* Project Thumbnail Image with Overlay */}
        <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-950 border-b border-slate-800/80">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover object-top filter brightness-95 group-hover:scale-105 group-hover:brightness-100 transition-all duration-500 ease-out"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Top Badges */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border backdrop-blur-md ${badgeInfo.color}`}
            >
              <StatusIcon className="w-3.5 h-3.5" />
              <span>{badgeInfo.label}</span>
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono text-slate-300 bg-slate-950/80 border border-slate-800 backdrop-blur-md">
              <FlaskConical className="w-3 h-3 text-blue-400" />
              <span>{project.timeline}</span>
            </span>
          </div>

          {/* Quick Metrics Overlay on Bottom of Image */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3 overflow-x-auto text-[11px] font-mono text-slate-300">
            {project.metrics.slice(0, 3).map((metric, i) => (
              <div
                key={i}
                className="px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-800/80 backdrop-blur-sm whitespace-nowrap"
              >
                <span className="text-blue-400 font-bold">{metric.value}</span>{' '}
                <span className="text-slate-400">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card Body */}
        <div className="flex-1 flex flex-col p-6 sm:p-7">
          {/* Category & Organization */}
          <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-400 mb-2">
            <span className="text-blue-400 font-medium uppercase tracking-wider">
              {project.category}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-blue-300 transition-colors">
            {project.title}
          </h3>

          {/* Short Summary */}
          <p className="mt-3 text-sm text-slate-300 leading-relaxed line-clamp-3">
            {project.summary}
          </p>

          {/* Key Implementations Highlights */}
          <div className="mt-5 space-y-2 border-t border-slate-800/80 pt-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
              Key Highlights:
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {project.keyHighlights.slice(0, 3).map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <span className="line-clamp-2">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Badges */}
          <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech, i) => (
              <span
                key={i}
                className="px-2 py-0.5 text-xs font-mono bg-slate-800/90 text-slate-300 rounded border border-slate-700/60"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="px-1.5 py-0.5 text-xs font-mono text-slate-500">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>

          {/* Card Action Buttons */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
            <a
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-blue-600 hover:bg-blue-500 active:scale-95 text-white transition-all shadow-sm shadow-blue-600/30 group/btn"
            >
              <span>View Case Study</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
            </a>

            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Site</span>
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800/90 hover:bg-slate-700 border border-slate-700 transition-all"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Code</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => setShowPreviewModal(true)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all"
                title="Quick Overview & Data Flow"
              >
                <Eye className="w-3.5 h-3.5 text-blue-400" />
                <span>Quick View</span>
              </button>
            </div>

          </div>
        </div>
      </motion.div>

      {/* Quick Preview Lightbox / Modal */}
      <AnimatePresence>
        {showPreviewModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-700 p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border ${badgeInfo.color}`}>
                  {project.category}
                </span>
              </div>

              <h2 className="text-2xl font-display font-bold text-white mb-4">
                {project.title}
              </h2>

              <div className="rounded-xl overflow-hidden border border-slate-800 mb-6 bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover object-top"
                />
              </div>

              <div className="space-y-4 text-sm text-slate-300">
                <div>
                  <h4 className="font-semibold text-white mb-1">Data Flow &amp; Architecture:</h4>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 font-mono">
                    {project.architectureOverview}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-2">Implementation Details:</h4>
                  <ul className="space-y-2 text-xs sm:text-sm">
                    {project.contributions.map((c, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.screenshotsNotice && (
                  <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span>{project.screenshotsNotice}</span>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-5 border-t border-slate-800 flex items-center justify-between gap-4">
                <a
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs uppercase tracking-wider transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>Open Full Case Study</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowPreviewModal(false)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectCard;
