import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const updates = [
  {
    title: "New same-day imaging pathway opens for orthopedic patients",
    category: "Operations",
    date: "May 2026",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "City General expands remote lab result notifications",
    category: "Patient portal",
    date: "May 2026",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Stroke response team earns regional quality recognition",
    category: "Emergency care",
    date: "April 2026",
    image:
      "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=85",
  },
];

export default function Blog() {
  return (
    <section id="news" className="bg-white py-20 dark:bg-[#182136]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-normal text-indigo-600 dark:text-indigo-400">
              News
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-normal text-slate-950 sm:text-4xl dark:text-white">
              Hospital updates without the clutter.
            </h2>
          </div>
          <Link
            to="#contact"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-2 font-semibold text-slate-950 hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-[#24304a]"
          >
            Media contact
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {updates.map((update) => (
            <article
              key={update.title}
              className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50 dark:bg-[#1b253b]"
            >
              <img
                src={update.image}
                className="h-48 w-full object-cover"
                alt=""
                aria-hidden="true"
              />
              <div className="p-5">
                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  {update.category} · {update.date}
                </p>
                <h3 className="mt-3 text-lg font-bold leading-7 text-slate-950 dark:text-white">
                  {update.title}
                </h3>
                <Link
                  to="#contact"
                  className="mt-5 inline-flex text-sm font-semibold text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
                >
                  Read update
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
