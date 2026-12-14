import Head from "next/head";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { profile } from "../data";

const NotFound = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <Head>
        <title>404 — Page Not Found | {profile.name}</title>
      </Head>
      <p className="font-mono text-sm font-bold text-blue-600 dark:text-blue-400">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
      >
        <FiArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>
    </div>
  );
};

export default NotFound;
