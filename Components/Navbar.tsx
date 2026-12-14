import Link from "next/link";
import { useRouter } from "next/router";

const NAV_ITEMS = [
  { name: "About", route: "/" },
  { name: "Resume", route: "/resume" },
  { name: "Projects", route: "/projects" },
];

const Navbar = () => {
  const { pathname } = useRouter();

  const activeTitle =
    NAV_ITEMS.find((item) => item.route === pathname)?.name ?? "Portfolio";

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 px-6 py-4 dark:border-slate-800">
      <div className="flex items-center gap-2.5">
        <span className="h-5 w-1 rounded-full bg-blue-600 dark:bg-blue-400" />
        <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
          {activeTitle}
        </h2>
      </div>

      <nav aria-label="Primary navigation" className="flex items-center gap-1.5">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.route;
          return (
            <Link
              key={item.route}
              href={item.route}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-dark-300 dark:hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
};

export default Navbar;
