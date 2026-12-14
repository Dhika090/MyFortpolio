import { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiBriefcase } from "react-icons/fi";
import ServiceCard from "../Components/ServiceCard";
import { fadeInUp, routeAnimation, stagger } from "../animations";
import {
  experiences,
  profile,
  services,
  trustedOrganizations,
} from "../data";

const About: NextPage = () => {
  const latestExperiences = experiences.slice(0, 3);

  return (
    <motion.div
      variants={routeAnimation}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-1 flex-col justify-between"
    >
      <Head>
        <title>{profile.name} — {profile.role}</title>
        <meta
          name="description"
          content="Full-Stack Software Engineer experienced in React, TypeScript, .NET, and Laravel. Delivered enterprise solutions for PGN, MUF Bank Mandiri, and Home Credit Indonesia."
        />
        <meta
          property="og:title"
          content={`${profile.name} — ${profile.role}`}
        />
        <meta
          property="og:description"
          content={profile.summary}
        />
        <meta property="og:type" content="website" />
      </Head>

      {/* Summary & Organizations */}
      <section className="px-6 py-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 font-mono text-xs font-medium text-blue-700 dark:text-blue-300">
          {profile.headline}
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Building reliable enterprise platforms &amp; scalable web applications.
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          {profile.summary}
        </p>

        {/* Organizations Strip */}
        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Delivered Production Systems For
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {trustedOrganizations.map((org) => (
              <div
                key={org.name}
                className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-dark-200/70"
              >
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {org.name}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {org.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="border-t border-slate-200/80 bg-slate-50/70 px-6 py-6 dark:border-slate-800 dark:bg-dark-100/60">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Core Engineering Capabilities
          </h3>
        </div>

        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="mt-4 grid gap-4 md:grid-cols-2"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={fadeInUp}>
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Recent Career Snapshot */}
      <section className="border-t border-slate-200/80 px-6 py-6 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <FiBriefcase className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            Recent Experience
          </h3>
          <div className="flex items-center gap-3">
            <Link
              href="/resume"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Full Timeline
              <FiArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
            >
              View Projects
              <FiArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {latestExperiences.map((exp) => (
            <div
              key={exp.id}
              className="rounded-xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-dark-200/70"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium text-blue-600 dark:text-blue-400">
                  {exp.period}
                </span>
                {exp.isCurrent && (
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    Current
                  </span>
                )}
              </div>
              <h4 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                {exp.role}
              </h4>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                {exp.company}
                {exp.clientOrUnit ? ` (${exp.clientOrUnit})` : ""}
              </p>
              <div className="mt-3 flex flex-wrap gap-1">
                {exp.techs.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-dark-300 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default About;
