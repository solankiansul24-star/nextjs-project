import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      {/* Gradient background */}
      <div className="absolute inset-0 hero-gradient"></div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 py-32 text-center">

        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Send Beautiful
          <span className="block text-gray-300">
            Video Greeting Cards
          </span>
        </h1>

        <p className="text-gray-400 mt-6 max-w-xl mx-auto">
          Choose a video card, add your message,
          and share a unique link instantly with anyone.
        </p>

        <div className="mt-10 flex justify-center gap-4">

          <Link
            href="/cards"
            className="bg-white text-black px-6 py-3 rounded-xl font-medium"
          >
            Browse Cards
          </Link>

          <Link
            href="/pricing"
            className="border border-neutral-700 px-6 py-3 rounded-xl"
          >
            Pricing
          </Link>

        </div>

      </div>
    </section>
  );
}