import { ArrowDown, ArrowRight, ExternalLink, Link2 } from "lucide-react";

export default function LiveDemo() {
  return (
    <section className="bg-slate-50 py-28">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-2xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            LIVE DEMO
          </span>

          <h2 className="mt-6 text-5xl font-bold tracking-tight text-slate-900">
            See How QuickLink Works
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            From a long URL to a clean branded short link in seconds.
          </p>

        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-2">

          {/* Left */}

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">

                <Link2 size={22} />

              </div>

              <div>

                <h3 className="text-xl font-bold">

                  URL Transformation

                </h3>

                <p className="text-sm text-slate-500">

                  Example Workflow

                </p>

              </div>

            </div>

            <div className="mt-10 space-y-8">

              <div>

                <p className="mb-2 text-sm font-semibold text-slate-500">

                  Original URL

                </p>

                <div className="rounded-xl bg-slate-100 p-4 font-mono text-sm break-all">

                  https://www.google.com/search?q=nextjs+url+shortener+tutorial

                </div>

              </div>

              <div className="flex justify-center">

                <ArrowDown className="text-blue-600" size={30} />

              </div>

              <div>

                <p className="mb-2 text-sm font-semibold text-slate-500">

                  Short URL

                </p>

                <div className="rounded-xl bg-blue-600 p-4 font-mono text-white">

                  https://quicklink.app/devpk

                </div>

              </div>

            </div>

          </div>

          {/* Right */}

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

            <h3 className="text-2xl font-bold">

              Redirect Experience

            </h3>

            <p className="mt-2 text-slate-500">

              Visitors are redirected instantly.

            </p>

            <div className="mt-10 rounded-2xl border border-slate-200">

              {/* Browser */}

              <div className="flex items-center gap-2 border-b bg-slate-100 px-4 py-3">

                <div className="h-3 w-3 rounded-full bg-red-400"></div>
                <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                <div className="h-3 w-3 rounded-full bg-green-400"></div>

                <div className="ml-4 rounded-lg bg-white px-4 py-1 text-sm text-slate-500">

                  quicklink.app/devpk

                </div>

              </div>

              <div className="p-8">

                <div className="flex items-center justify-center">

                  <ArrowRight
                    className="text-blue-600"
                    size={34}
                  />

                </div>

                <div className="mt-8 rounded-2xl bg-slate-100 p-6">

                  <div className="flex items-center gap-3">

                    <ExternalLink
                      size={20}
                      className="text-blue-600"
                    />

                    <span className="font-medium">

                      Redirected Successfully

                    </span>

                  </div>

                  <p className="mt-4 break-all text-sm text-slate-600">

                    https://www.google.com/search?q=nextjs+url+shortener+tutorial

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}