import Link from "next/link";

export default function FeaturedCards() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">

      <h2 className="text-3xl font-bold mb-10">
        Featured Cards
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-neutral-900 rounded-xl p-6">
          <h3 className="font-semibold mb-2">
            Birthday Card
          </h3>
          <p className="text-gray-400 text-sm">
            Celebrate birthdays with beautiful video greetings.
          </p>
        </div>

        <div className="bg-neutral-900 rounded-xl p-6">
          <h3 className="font-semibold mb-2">
            Anniversary Card
          </h3>
          <p className="text-gray-400 text-sm">
            Send love with personalized video messages.
          </p>
        </div>

        <div className="bg-neutral-900 rounded-xl p-6">
          <h3 className="font-semibold mb-2">
            Celebration Card
          </h3>
          <p className="text-gray-400 text-sm">
            Perfect for congratulations and celebrations.
          </p>
        </div>

      </div>

      <div className="mt-10">
        <Link
          href="/cards"
          className="text-white underline"
        >
          View all cards →
        </Link>
      </div>

    </section>
  );
}