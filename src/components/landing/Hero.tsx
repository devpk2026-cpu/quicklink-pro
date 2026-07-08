import UrlForm from "@/components/forms/UrlForm";

export default function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden py-24">

      <div className="absolute inset-0 -z-10">

        <div className="absolute left-20 top-10 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="absolute right-10 top-32 h-96 w-96 rounded-full bg-cyan-400/10 blur-[150px]" />

        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-400/10 blur-[140px]" />

      </div>

      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-4xl text-center">

          <div className="inline-flex items-center rounded-full border border-blue-100 bg-white px-5 py-2 text-sm font-medium shadow-sm">

            🚀 Smart URL Platform

          </div>

          <h1 className="mt-8 text-6xl font-black tracking-tight text-slate-900 md:text-7xl">

            Create Smart

            <span className="block bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 bg-clip-text text-transparent">

              Links

            </span>

            That People Trust

          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-xl leading-8 text-slate-600">

            Shorten, customize and protect your links with
            password protection, QR codes, expiration,
            analytics and much more.

          </p>

          <div className="mt-14">

            <UrlForm />

          </div>

        </div>

      </div>

    </section>
  );
}