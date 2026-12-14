import { FunctionComponent, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { AiFillGithub } from "react-icons/ai";
import { FiArrowUpRight, FiExternalLink, FiLayers, FiLock } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { IProject } from "../type";

interface ProjectCardProps {
  project: IProject;
  isSelected: boolean;
  onSelect: (id: number | null) => void;
}

const ProjectCard: FunctionComponent<ProjectCardProps> = ({
  project,
  isSelected,
  onSelect,
}) => {
  const {
    id,
    name,
    organization,
    period,
    image_path,
    deployed_url,
    github_url,
    description,
    highlights,
    key_techs,
    isConfidential,
  } = project;

  useEffect(() => {
    if (!isSelected) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSelect(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSelected, onSelect]);

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(id);
          }
        }}
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white transition hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-slate-800 dark:bg-dark-200/80 dark:hover:border-blue-400/40"
      >
        <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-dark-300">
          {image_path ? (
            <Image
              src={image_path}
              alt={name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-4 text-white">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/20 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-200">
                  <FiLayers className="h-3 w-3" />
                  Case Study
                </span>
                {isConfidential && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-600/70 bg-slate-800/80 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                    <FiLock className="h-2.5 w-2.5" />
                    Internal
                  </span>
                )}
              </div>
              <div>
                <p className="font-mono text-xs text-blue-300">{organization}</p>
                <p className="mt-1 line-clamp-2 text-sm font-bold text-white">
                  {name}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <span className="truncate">{organization}</span>
              <span className="shrink-0 font-mono">{period}</span>
            </div>
            <h3 className="mt-1.5 text-base font-bold text-slate-900 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
              {name}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {description}
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap gap-1">
              {key_techs.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:bg-dark-300 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
              {key_techs.length > 3 && (
                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-dark-300 dark:text-slate-400">
                  +{key_techs.length - 3}
                </span>
              )}
            </div>
            <FiArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-blue-600 dark:group-hover:text-blue-400" />
          </div>
        </div>
      </div>

      {isSelected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => onSelect(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`project-modal-${id}`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-dark-500"
          >
            <button
              type="button"
              onClick={() => onSelect(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full border border-slate-200 bg-slate-50 p-1.5 text-slate-600 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-dark-300 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <MdClose className="h-5 w-5" />
            </button>

            <div className="pr-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                <span>{organization}</span>
                <span>•</span>
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  {period}
                </span>
              </div>
              <h2
                id={`project-modal-${id}`}
                className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl"
              >
                {name}
              </h2>
            </div>

            {image_path && (
              <div className="relative mt-4 h-56 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-dark-300 sm:h-64">
                <Image
                  src={image_path}
                  alt={name}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {description}
            </p>

            {highlights.length > 0 && (
              <div className="mt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Contributions
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-1.5">
              {key_techs.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-dark-300 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              {github_url && (
                <a
                  href={github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-dark-300 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  <AiFillGithub className="h-4 w-4" />
                  Source Code
                </a>
              )}
              {deployed_url && (
                <a
                  href={deployed_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  <FiExternalLink className="h-4 w-4" />
                  Live Project
                </a>
              )}
              {isConfidential && !github_url && !deployed_url && (
                <span className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                  <FiLock className="h-3.5 w-3.5" />
                  Proprietary / Enterprise System (Repository &amp; Demo Confidential)
                </span>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default ProjectCard;
