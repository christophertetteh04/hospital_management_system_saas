import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { useAuthStore } from "@/lib/store/auth.store";

export default function Contact() {
  const { isAuthenticated } = useAuthStore();
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSending(true);

    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      String(form.get("topic") || "City General Hospital inquiry"),
    );
    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nEmail: ${form.get("email")}\nPhone: ${form.get("phone")}\n\n${form.get("message")}`,
    );

    window.location.href = `mailto:info@citygeneral.org?subject=${subject}&body=${body}`;
    toast.success("Opening your email client");
    setIsSending(false);
  };

  return (
    <section id="contact" className="bg-slate-50 py-20 dark:bg-[#1b253b]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-normal text-indigo-500 dark:text-indigo-200">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-normal text-slate-950 sm:text-4xl dark:text-white">
            Reach the right care channel quickly.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-700 dark:text-slate-300">
            For medical emergencies, call emergency services immediately. For
            protected health information, use the authenticated patient portal.
          </p>

          <div className="mt-8 grid gap-4">
            <a
              href="tel:+15551234567"
              className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-4 text-slate-950 hover:border-indigo-300 dark:bg-[#182136] dark:text-white"
            >
              <Phone
                className="h-5 w-5 text-indigo-500 dark:text-indigo-200"
                aria-hidden="true"
              />
              <span>
                <span className="block text-sm text-slate-500 dark:text-slate-400">
                  Main line
                </span>
                <span className="font-bold">(555) 123-4567</span>
              </span>
            </a>
            <a
              href="mailto:info@citygeneral.org"
              className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-4 text-slate-950 hover:border-indigo-300 dark:bg-[#182136] dark:text-white"
            >
              <Mail
                className="h-5 w-5 text-indigo-500 dark:text-indigo-200"
                aria-hidden="true"
              />
              <span>
                <span className="block text-sm text-slate-500 dark:text-slate-400">
                  General inbox
                </span>
                <span className="font-bold">info@citygeneral.org</span>
              </span>
            </a>
            <div className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-4 text-slate-950 dark:bg-[#182136] dark:text-white">
              <MapPin
                className="h-5 w-5 text-indigo-500 dark:text-indigo-200"
                aria-hidden="true"
              />
              <span>
                <span className="block text-sm text-slate-500 dark:text-slate-400">
                  Campus
                </span>
                <span className="font-bold">1200 Healthcare Blvd, CA</span>
              </span>
            </div>
          </div>

          {isAuthenticated() && (
            <Link
              to="/patient/portal"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-indigo-400 px-4 py-2 font-semibold text-white hover:bg-indigo-500 dark:bg-indigo-300 dark:text-slate-950"
            >
              Message your care team in the portal
            </Link>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:bg-[#182136]"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-slate-950 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-[#1b253b] dark:text-white dark:focus:ring-indigo-300"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-slate-950 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-[#1b253b] dark:text-white dark:focus:ring-indigo-300"
              />
            </div>
            <div>
              <label
                htmlFor="phone"
                className="text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-slate-950 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-[#1b253b] dark:text-white dark:focus:ring-indigo-300"
              />
            </div>
            <div>
              <label
                htmlFor="topic"
                className="text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                Topic
              </label>
              <select
                id="topic"
                name="topic"
                className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-slate-950 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-[#1b253b] dark:text-white dark:focus:ring-indigo-300"
              >
                <option>Appointment question</option>
                <option>Billing</option>
                <option>Medical records</option>
                <option>Media request</option>
              </select>
            </div>
          </div>
          <div className="mt-5">
            <label
              htmlFor="message"
              className="text-sm font-semibold text-slate-800 dark:text-slate-100"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-slate-950 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-[#1b253b] dark:text-white dark:focus:ring-indigo-300"
            />
          </div>
          <button
            type="submit"
            disabled={isSending}
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-indigo-400 px-6 py-3 font-semibold text-white hover:bg-indigo-500 disabled:opacity-60 dark:bg-indigo-300 dark:text-slate-950 dark:hover:bg-indigo-200"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            {isSending ? "Preparing..." : "Send inquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}
