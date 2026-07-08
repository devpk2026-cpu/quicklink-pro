import FeatureCard from "./FeatureCard";

import {
  Link2,
  ShieldCheck,
  Clock3,
  QrCode,
  ChartColumn,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: <Link2 size={28} />,
    title: "Custom Short Links",
    description:
      "Create beautiful branded URLs instead of random characters.",
  },

  {
    icon: <ShieldCheck size={28} />,
    title: "Password Protection",
    description:
      "Protect sensitive links with secure password authentication.",
  },

  {
    icon: <Clock3 size={28} />,
    title: "Link Expiration",
    description:
      "Automatically disable links after a selected date and time.",
  },

  {
    icon: <QrCode size={28} />,
    title: "QR Code Generator",
    description:
      "Generate downloadable QR codes instantly for every short link.",
  },

  {
    icon: <ChartColumn size={28} />,
    title: "Analytics",
    description:
      "Track clicks, devices, browsers and visitor locations in real time.",
  },

  {
    icon: <Sparkles size={28} />,
    title: "Lightning Fast",
    description:
      "Optimized infrastructure ensures instant redirects worldwide.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-28"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-2xl text-center">

          <span
            className="
            rounded-full
            bg-blue-50
            px-4
            py-2
            text-sm
            font-semibold
            text-blue-600
          "
          >
            FEATURES
          </span>

          <h2 className="mt-6 text-5xl font-bold tracking-tight">

            Everything You Need

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Powerful tools for developers, startups and businesses
            to create, manage and track smart links.

          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}

        </div>

      </div>
    </section>
  );
}