import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-24 text-center">

      <h2 className="text-4xl font-bold mb-6">
        Ready to Send Your First Card?
      </h2>

      <p className="text-gray-400 mb-10">
        Create and share beautiful video greeting cards in seconds.
      </p>

      <Link
        href="/cards"
        className="bg-white text-black px-8 py-4 rounded-xl font-medium"
      >
        Get Started
      </Link>

    </section>
  );
}