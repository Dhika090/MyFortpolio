import { useState } from "react";
import Head from "next/head";
import { motion } from "framer-motion";
import ProjectCard from "../Components/ProjectCard";
import { fadeInUp, routeAnimation, stagger } from "../animations";
import { profile, projects } from "../data";
import { ProjectCategory } from "../type";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Enterprise",
  "Full-Stack",
  "Frontend",
  "Mobile",
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category.includes(activeCategory));

  return (
    <motion.div
      variants={routeAnimation}
      initial="initial"
      animate="animate"
      exit="exit"
      className="px-6 py-6"
    >
      <Head>
        <title>Projects | {profile.name}</title>
        <meta
          name="description"
          content="Enterprise systems and web/mobile projects built by Andika Bagus Pambudi using .NET, Laravel, React, TypeScript, and Java Spring Boot."
        />
      </Head>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">
            Selected Work &amp; Case Studies
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Click any card to inspect architecture highlights and technologies.
          </p>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-1.5"
        >
          {CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.category.includes(category)).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-dark-300 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                {category}{" "}
                <span
                  className={`ml-1 font-mono text-[10px] ${
                    isActive
                      ? "text-blue-100"
                      : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={activeCategory}
        variants={stagger}
        initial="initial"
        animate="animate"
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {filteredProjects.map((project) => (
          <motion.div key={project.id} variants={fadeInUp}>
            <ProjectCard
              project={project}
              isSelected={selectedId === project.id}
              onSelect={setSelectedId}
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Projects;
