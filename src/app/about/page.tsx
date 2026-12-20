import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

const title = "About Nexphoria | Our physicians and approach to peptide care";
const description =
  "Meet the physicians behind Nexphoria and learn how your goals, health history and lab results guide decisions about peptide care.";
const url = "https://nexphoria.com/about";
const images = ["https://nexphoria.com/og-image.jpg"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Nexphoria", type: "website", images },
  twitter: { card: "summary_large_image", title, description, images },
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": url,
  name: "About Nexphoria",
  url,
  description,
  mainEntity: {
    "@type": "Organization",
    "@id": "https://nexphoria.com/#organization",
    name: "Nexphoria",
    url: "https://nexphoria.com",
    logo: "https://nexphoria.com/brand/logo-black.svg",
  },
};

const questions = [
  {
    title: "What would you like to change?",
    body: "Maybe you want to get back to training after a long break. Maybe you want to wake up feeling rested. Your intake starts with what a better day would look like for you.",
  },
  {
    title: "Is a peptide right for you?",
    body: "A physician reviews your health history, medications and lab results. They may ask for more information or decide against a prescription.",
  },
  {
    title: "How will we know it’s working?",
    body: "If you start treatment, your physician explains what to watch for. At your 90-day review, you’ll compare how you feel and what your labs show with where you started.",
  },
];

const PHYSICIANS = [
  {
    name: "Dr. David Mercer, MD",
    title: "Medical Director",
    credentials: [
      "MD — Johns Hopkins University School of Medicine",
      "Board-Certified Internal Medicine & Sports Medicine",
      "Fellowship in Longevity & Regenerative Medicine",
      "15 years clinical experience",
    ],
    bio: "Dr. Mercer co-founded Nexphoria and leads the clinical review board. His work draws on his experience caring for athletes and executives.",
    focus: "Longevity Medicine · Sports Performance · Peptide Pharmacology · GLP-1 Therapies",
  },
  {
    name: "Dr. Sara Kim, MD",
    title: "Lead Prescribing Physician",
    credentials: [
      "MD — Stanford University School of Medicine",
      "Board-Certified OB/GYN & Integrative Medicine",
      "Specialized training in hormonal optimization & peptide therapy",
      "12 years clinical practice",
    ],
    bio: "Dr. Kim reviews patient intakes and developed the Glow and Restore programs. Her focus is how patient history and lab results inform care.",
    focus: "Hormonal Optimization · Skin & Aesthetic Medicine · NAD+ Therapy · Cellular Longevity",
  },
  {
    name: "Dr. Ryan Torres, DO",
    title: "Protocol & Outcomes Physician",
    credentials: [
      "DO — Touro University College of Osteopathic Medicine",
      "Board-Certified Family Medicine & Anti-Aging Medicine",
      "Certified in GLP-1 & Metabolic Optimization",
      "10 years clinical experience",
    ],
    bio: "Dr. Torres oversees metabolic care and leads the 90-day follow-up reviews. He also co-authors the clinical outcomes reports.",
    focus: "Metabolic Medicine · GLP-1 Protocols · Body Composition · Anti-Aging Medicine",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <section className="container-nex grid items-center gap-10 pb-14 pt-32 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-40">
        <div>
          <p className="eyebrow">About Nexphoria</p>
          <h1 className="mt-6 text-[clamp(3rem,6vw,5.25rem)] leading-[1.02] tracking-tight">
            Peptide care starts <em className="text-gold-text">with a question.</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-700">
            What would make a good day feel even better? At Nexphoria, a
            physician looks at your answer alongside your health history and lab
            results to decide whether peptide therapy makes sense for you.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium">
            <Link href="/how-it-works" className="inline-flex items-center gap-3 rounded-full bg-dark px-6 py-4 text-white hover:bg-stone-700">
              How care works <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href="#physicians" className="py-3 underline decoration-gold underline-offset-8 hover:decoration-current">
              Meet our physicians
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[5/6]">
          <Image src="/images/image0019.jpg" alt="" fill preload className="object-cover" />
        </div>
      </section>

      <section className="bg-dark py-16 text-white lg:py-24">
        <div className="container-nex">
          <p className="eyebrow text-[#dacb8d]">Our approach</p>
          <h2 className="mt-4 text-4xl leading-tight md:text-5xl">Three questions guide your care.</h2>
          <ol className="mt-10 grid gap-9 md:grid-cols-3">
            {questions.map(({ title, body }, index) => (
              <li key={title} className="border-t border-white/25 pt-5">
                <span aria-hidden="true" className="text-sm tracking-widest text-[#dacb8d]">0{index + 1}</span>
                <h3 className="my-4 text-3xl leading-tight">{title}</h3>
                <p className="leading-relaxed text-stone-300">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="physicians" className="container-nex grid scroll-mt-20 gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:py-24">
        <div>
          <p className="eyebrow">Clinical team</p>
          <h2 className="mt-4 text-4xl leading-tight md:text-5xl">Meet our physicians</h2>
        </div>
        <div className="divide-y divide-stone-300 border-y border-stone-300">
          {PHYSICIANS.map((doctor) => (
            <details key={doctor.name} className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-6 hover:text-gold-text [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block font-display text-3xl leading-tight">{doctor.name}</span>
                  <span className="mt-1 block text-sm text-stone-600">{doctor.title}</span>
                </span>
                <Plus aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <div className="max-w-2xl space-y-4 pb-8 text-stone-700">
                <p>{doctor.bio}</p>
                <p className="text-sm font-medium">{doctor.focus}</p>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {doctor.credentials.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#eee9df] py-14">
        <div className="container-nex flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-4xl leading-tight md:text-5xl">Tell us what you’d like to change.</h2>
          <Link href="/intake" className="inline-flex items-center gap-3 rounded-full bg-dark px-6 py-4 text-sm font-medium text-white hover:bg-stone-700">
            Start your intake <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
