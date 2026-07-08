import {
  Calendar,
  ChartColumn,
  LockKeyhole,
  Pencil,
  QrCode,
  CheckCircle2,
} from "lucide-react";

export default function AdvancedFeatures() {
  return (
    <section className="py-28">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-2xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            SMART FEATURES
          </span>

          <h2 className="mt-6 text-5xl font-bold tracking-tight">
            More Than Just a URL Shortener
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            Everything you need to create secure, branded and trackable
            links for your business.
          </p>

        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-2">

          {/* Left */}

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

            <h3 className="text-2xl font-bold">
              Smart Link Settings
            </h3>

            <p className="mt-2 text-slate-500">
              Configure your link before generating it.
            </p>

            <div className="mt-8 space-y-5">

              <div className="flex items-center justify-between rounded-2xl border p-5">

                <div className="flex items-center gap-4">

                  <Pencil className="text-blue-600" />

                  <div>

                    <h4 className="font-semibold">
                      Custom Alias
                    </h4>

                    <p className="text-sm text-slate-500">
                      quicklink.app/pankaj
                    </p>

                  </div>

                </div>

                <CheckCircle2 className="text-green-500" />

              </div>

              <div className="flex items-center justify-between rounded-2xl border p-5">

                <div className="flex items-center gap-4">

                  <LockKeyhole className="text-blue-600" />

                  <div>

                    <h4 className="font-semibold">
                      Password Protection
                    </h4>

                    <p className="text-sm text-slate-500">
                      ********
                    </p>

                  </div>

                </div>

                <CheckCircle2 className="text-green-500" />

              </div>

              <div className="flex items-center justify-between rounded-2xl border p-5">

                <div className="flex items-center gap-4">

                  <Calendar className="text-blue-600" />

                  <div>

                    <h4 className="font-semibold">
                      Expiration Date
                    </h4>

                    <p className="text-sm text-slate-500">
                      31 Dec 2026
                    </p>

                  </div>

                </div>

                <CheckCircle2 className="text-green-500" />

              </div>

            </div>

          </div>

          {/* Right */}

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

            <h3 className="text-2xl font-bold">
              After Link Creation
            </h3>

            <p className="mt-2 text-slate-500">
              Everything generated automatically.
            </p>

            <div className="mt-8 space-y-6">

              <div className="rounded-2xl bg-slate-50 p-6">

                <div className="flex items-center gap-3">

                  <QrCode className="text-blue-600" />

                  <span className="font-semibold">
                    QR Code
                  </span>

                </div>

                <div className="mt-5 flex h-44 items-center justify-center rounded-xl border bg-white">

                  <span className="text-slate-400">
                    QR Preview
                  </span>

                </div>

              </div>

              <div className="rounded-2xl bg-slate-50 p-6">

                <div className="flex items-center gap-3">

                  <ChartColumn className="text-blue-600" />

                  <span className="font-semibold">
                    Analytics
                  </span>

                </div>

                <div className="mt-5 grid grid-cols-3 gap-4">

                  <div className="rounded-xl bg-white p-4 text-center">

                    <h4 className="text-2xl font-bold">
                      256
                    </h4>

                    <p className="text-sm text-slate-500">
                      Clicks
                    </p>

                  </div>

                  <div className="rounded-xl bg-white p-4 text-center">

                    <h4 className="text-2xl font-bold">
                      18
                    </h4>

                    <p className="text-sm text-slate-500">
                      Countries
                    </p>

                  </div>

                  <div className="rounded-xl bg-white p-4 text-center">

                    <h4 className="text-2xl font-bold">
                      74%
                    </h4>

                    <p className="text-sm text-slate-500">
                      Mobile
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}