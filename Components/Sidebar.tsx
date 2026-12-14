import { useEffect, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { FiDownload, FiExternalLink, FiMail, FiMapPin, FiMoon, FiPhone, FiSun } from "react-icons/fi";
import { fadeInUp } from "../animations";
import { profile } from "../data";

const Sidebar = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <motion.div
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      className="flex flex-col items-center text-center"
    >
      <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-blue-500/30 bg-slate-100 p-0.5 shadow-md dark:border-blue-400/30 dark:bg-slate-800">
        <Image
          src="/image/Foto.png"
          alt={profile.name}
          width={112}
          height={112}
          priority
          className="h-full w-full rounded-full object-cover"
        />
      </div>

      <h1 className="mt-4 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
        {profile.firstName}{" "}
        <span className="text-blue-600 dark:text-blue-400">
          {profile.lastName}
        </span>
      </h1>

      <p className="mt-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
        {profile.role}
      </p>
      <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
        {profile.headline}
      </p>

      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
        {profile.availability}
      </div>

      {/* CV Download & View */}
      <div className="mt-5 flex w-full gap-2">
        <a
          href={profile.cvPath}
          download={profile.cvDownloadName}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
        >
          <FiDownload className="h-4 w-4" />
          Download CV
        </a>
        <a
          href={profile.cvPath}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Preview CV in new tab"
          title="Open CV PDF"
          className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-dark-300 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <FiExternalLink className="h-4 w-4" />
        </a>
      </div>

      {/* Social Links */}
      <div className="mt-4 flex w-full items-center justify-center gap-3">
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-dark-200 dark:text-slate-300 dark:hover:text-blue-400"
        >
          <AiFillLinkedin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          LinkedIn
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900 dark:border-slate-800 dark:bg-dark-200 dark:text-slate-300 dark:hover:text-white"
        >
          <AiFillGithub className="h-4 w-4" />
          GitHub
        </a>
      </div>

      {/* Contact Details */}
      <div className="mt-5 w-full space-y-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-left text-xs dark:border-slate-800 dark:bg-dark-200/70">
        <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
          <FiMapPin className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
          <span>{profile.location}</span>
        </div>
        <a
          href={`mailto:${profile.email}`}
          className="flex items-center gap-2.5 text-slate-600 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
        >
          <FiMail className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
          <span className="truncate">{profile.email}</span>
        </a>
        <a
          href={profile.phoneHref}
          className="flex items-center gap-2.5 text-slate-600 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
        >
          <FiPhone className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
          <span>{profile.phone}</span>
        </a>
      </div>

      {/* Actions: Email + Theme */}
      <div className="mt-4 flex w-full items-center gap-2">
        <a
          href={`mailto:${profile.email}?subject=Engineering%20Opportunity`}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-900 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:border-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          <FiMail className="h-3.5 w-3.5" />
          Contact Me
        </a>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-dark-300 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          {mounted && theme === "dark" ? (
            <FiSun className="h-4 w-4 text-amber-400" />
          ) : (
            <FiMoon className="h-4 w-4 text-slate-700" />
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
