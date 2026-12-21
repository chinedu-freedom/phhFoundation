import PageHeader from "@/components/PageHeader";
import ContactForm from "./ContactForm";
import { MapPin, Phone, Mail, Clock, ShieldAlert } from "lucide-react";

export const metadata = {
  title: "Contact Us | HH Foundation",
  description: "Get in touch with the HH Foundation team. Find our office address, phone numbers, email details, and submission form.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full bg-slate-50 dark:bg-zinc-950/20">
      {/* 1. Header Banner */}
      <PageHeader
        subtitle="Contact Us"
        title="Get in Touch"
        description="Have questions about our humanitarian programs, educational scholarships, medical outreaches, or how you can sponsor a community project? Send us a message or reach out directly."
        bgImage="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&auto=format&fit=crop&q=80"
        alt="Office staff background"
      />

      {/* 2. Contact Details & Form */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Side: Contact Information Cards */}
            <div className="lg:col-span-5 space-y-6">
              {/* Main Info */}
              <div className="rounded-3xl border border-slate-100/70 bg-white p-5 sm:p-8 dark:bg-zinc-900 dark:border-zinc-800/80 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white font-poppins">Contact Info</h3>
                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                  Feel free to contact us via any of the channels below.
                </p>

                <ul className="mt-8 space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white font-poppins">Headquarters</h4>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-5">
                        10 Prof. Daddy Hezekiah Avenue Inland-town Onitsha
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white font-poppins">Phone Lines</h4>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        08075889097
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white font-poppins">Email Address</h4>
                      <a href="mailto:info@hephzibahhumanitarianf.org" className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors block">
                        info@hephzibahhumanitarianf.org
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white font-poppins">Office Hours</h4>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        Mon - Fri: 8:00 AM - 5:00 PM
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>

          {/* Full Width Map Container below */}
          <div className="mt-12 rounded-md overflow-hidden border border-slate-100/80 bg-zinc-100 dark:border-zinc-800 shadow-md relative group h-[500px]">
            <iframe
              src="https://maps.google.com/maps?q=10%20Prof.%20Daddy%20Hezekiah%20Avenue,%20Inland-town,%20Onitsha&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 grayscale dark:invert dark:contrast-90 dark:opacity-85"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            {/* Overlay Action Button to compare directions */}
            <div className="absolute bottom-6 right-6 left-6 md:left-auto md:w-80">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=10+Prof.+Daddy+Hezekiah+Avenue,+Inland-town,+Onitsha"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-blue-600 px-5 py-3.5 text-xs font-bold text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer text-center"
              >
                <MapPin className="h-4 w-4" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

