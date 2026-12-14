import type { AppProps } from "next/app";
import { ThemeProvider } from "next-themes";
import { AnimatePresence } from "framer-motion";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import "../styles/globals.css";

function MyApp({ Component, pageProps, router }: AppProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <div className="font-sans relative min-h-screen bg-grid-pattern">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-40 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/15" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          <div className="grid grid-cols-12 items-start gap-6">
            <aside className="col-span-12 rounded-2xl border border-slate-200/80 bg-white/95 p-6 shadow-custom-light backdrop-blur dark:border-slate-800 dark:bg-dark-500/95 dark:shadow-custom-dark lg:sticky lg:top-8 lg:col-span-4 xl:col-span-3">
              <Sidebar />
            </aside>

            <main className="col-span-12 flex min-h-[75vh] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 shadow-custom-light backdrop-blur dark:border-slate-800 dark:bg-dark-500/95 dark:shadow-custom-dark lg:col-span-8 xl:col-span-9">
              <Navbar />
              <div className="flex flex-1 flex-col">
                <AnimatePresence mode="wait">
                  <Component {...pageProps} key={router.asPath} />
                </AnimatePresence>
              </div>
            </main>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default MyApp;
