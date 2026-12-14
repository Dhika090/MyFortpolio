import Head from "next/head";
import { motion } from "framer-motion";
import { FiAward, FiBookOpen, FiBriefcase, FiCode, FiDownload, FiExternalLink } from "react-icons/fi";
import { fadeInUp, routeAnimation, stagger } from "../animations";
import {
  education,
  experiences,
  leadershipAndAwards,
  profile,
  skillGroups,
} from "../data";

const Resume = () => {
  return (
    <motion.div
      variants={routeAnimation}
      initial="initial"
      animate="animate"
      exit="exit"
      className="px-6 py-6 space-y-8"
    >
      <Head>
        <title>Resume | {profile.name}</title>
        <meta
          name="description"
          content="Work experience at PGN, MUF Bank Mandiri, Home Credit Indonesia, Bapanas, technical skills, and education of Andika Bagus Pambudi."
        />
      </Head>

      {/* Top Resume Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-dark-200/70">
        <div>
          <h1 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
            Curriculum Vitae &amp; Career Timeline
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {profile.role} • {profile.location} ({profile.availability})
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={profile.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-dark-300 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <FiExternalLink className="h-3.5 w-3.5" />
            View PDF
          </a>
          <a
            href={profile.cvPath}
            download={profile.cvDownloadName}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            <FiDownload className="h-3.5 w-3.5" />
            Download PDF
          </a>
        </div>
      </div>

      {/* Work Experience Timeline */}
      <section>
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <FiBriefcase className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          Work Experience
        </h2>

        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="relative mt-5 space-y-5 border-l-2 border-slate-200 pl-5 dark:border-slate-800"
        >
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              variants={fadeInUp}
              className="relative rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-dark-200/70"
            >
              <span
                className={`absolute -left-[27px] top-6 h-3 w-3 rounded-full border-2 border-white dark:border-dark-500 ${
                  exp.isCurrent
                    ? "bg-emerald-500 ring-4 ring-emerald-500/20"
                    : "bg-blue-600 dark:bg-blue-400"
                }`}
              />

              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                    {exp.company}
                    {exp.clientOrUnit && (
                      <span className="font-normal text-slate-600 dark:text-slate-300">
                        {" "}
                        • {exp.clientOrUnit}
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {exp.isCurrent && (
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      Current
                    </span>
                  )}
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-600 dark:bg-dark-300 dark:text-slate-300">
                    {exp.period}
                  </span>
                </div>
              </div>

              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {exp.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {exp.techs.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-dark-300 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Technical Skills */}
      <section>
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <FiCode className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          Technical Skills
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-dark-200/70"
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {group.category}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-dark-300 dark:text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Leadership */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-dark-200/70">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <FiBookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            Education
          </h2>
          <div className="mt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {education.degree}
              </h3>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {education.period}
              </span>
            </div>
            <p className="mt-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
              {education.institution}
            </p>
            <p className="mt-2 inline-block rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              GPA: {education.gpa}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Thesis:{" "}
              </span>
              {education.thesis}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-dark-200/70">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <FiAward className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            Leadership &amp; Awards
          </h2>
          <div className="mt-4 space-y-3.5">
            {leadershipAndAwards.map((item) => (
              <div
                key={item.title}
                className="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0 dark:border-slate-800"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Resume;
