export default function HowItWorks() {
  return (
    <section className="bg-neutral-900 py-20">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold mb-12 text-center">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-10 text-center">

          <div>
            <div className="text-3xl mb-4">1</div>
            <h3 className="font-semibold mb-2">
              Choose a Card
            </h3>
            <p className="text-gray-400 text-sm">
              Pick a video greeting card from our collection.
            </p>
          </div>

          <div>
            <div className="text-3xl mb-4">2</div>
            <h3 className="font-semibold mb-2">
              Add Your Message
            </h3>
            <p className="text-gray-400 text-sm">
              Write a personalized message for the recipient.
            </p>
          </div>

          <div>
            <div className="text-3xl mb-4">3</div>
            <h3 className="font-semibold mb-2">
              Share the Link
            </h3>
            <p className="text-gray-400 text-sm">
              Send the unique card link to anyone instantly.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}