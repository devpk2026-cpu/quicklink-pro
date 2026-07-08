import {
  Link2,
  Settings2,
  WandSparkles,
  ChartColumn,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Paste Your URL",
    description:
      "Enter your long URL into the QuickLink generator.",
    icon: <Link2 className="h-6 w-6" />,
  },
  {
    number: "02",
    title: "Configure Options",
    description:
      "Choose custom alias, password protection, expiration and QR code.",
    icon: <Settings2 className="h-6 w-6" />,
  },
  {
    number: "03",
    title: "Generate Smart Link",
    description:
      "QuickLink creates a secure and optimized short URL instantly.",
    icon: <WandSparkles className="h-6 w-6" />,
  },
  {
    number: "04",
    title: "Share & Track",
    description:
      "Share your link and monitor clicks with detailed analytics.",
    icon: <ChartColumn className="h-6 w-6" />,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-slate-50 py-28">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            HOW IT WORKS
          </span>

          <h2 className="mt-6 text-5xl font-bold tracking-tight text-slate-900">
            Generate Your Smart Link
            <br />
            In Just Four Steps
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            QuickLink makes URL management simple, secure and fast.
          </p>

        </div>

        <div className="relative mt-20">

          {/* Vertical Line */}

          <div className="absolute left-8 top-0 hidden h-full w-1 rounded bg-blue-100 lg:block"></div>

          <div className="space-y-10">

            {steps.map((step) => (

              <div
                key={step.number}
                className="group grid gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:grid-cols-[100px_1fr_260px]"
              >

                {/* Left */}

                <div className="relative">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg">

                    {step.icon}

                  </div>

                  <span className="mt-3 block text-sm font-bold text-blue-600">
                    STEP {step.number}
                  </span>

                </div>

                {/* Center */}

                <div>

                  <h3 className="text-2xl font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {step.description}
                  </p>

                </div>

                {/* Right Preview */}

                <div className="rounded-2xl bg-slate-100 p-6">

                  <div className="text-sm font-semibold text-slate-500">
                    Preview
                  </div>

                  <div className="mt-5 rounded-xl border bg-white p-4">

                    {step.number === "01" && (
                      <p className="text-sm break-all text-slate-600">
                        https://google.com/very/long/link/example
                      </p>
                    )}

                    {step.number === "02" && (
                      <div className="space-y-2 text-sm">
                        <p>✓ Custom Alias</p>
                        <p>✓ Password</p>
                        <p>✓ Expiration</p>
                        <p>✓ QR Code</p>
                      </div>
                    )}

                    {step.number === "03" && (
                      <div className="font-mono text-blue-600">
                        quicklink.app/devpk
                      </div>
                    )}

                    {step.number === "04" && (
                      <div className="space-y-2">

                        <div className="flex justify-between">
                          <span>Clicks</span>
                          <span>256</span>
                        </div>

                        <div className="flex justify-between">
                          <span>Countries</span>
                          <span>18</span>
                        </div>

                        <div className="flex justify-between">
                          <span>Devices</span>
                          <span>Mobile</span>
                        </div>

                      </div>
                    )}

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}