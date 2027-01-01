const highlights = [
  "Reach the iconic Everest Base Camp",
  "Experience breathtaking sunrise views from Kala Patthar",
  "Explore traditional Sherpa villages and Buddhist monasteries",
  "Enjoy spectacular views of Everest, Lhotse and Ama Dablam",
];

export default function TripsHighlights() {
  return (
    <section
      id="highlights"
      className="scroll-mt-40 w-full bg-white py-16 md:py-20"
    >
      <div className="w-full">
        {/* Section Heading */}
        <div className="mb-10">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
            The Experience
          </span>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
            Trek Highlights
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
            Discover the memorable experiences waiting for you in the Everest
            region.
          </p>
        </div>

        {/* Highlights */}
        <div className="flex flex-col gap-4">
          {highlights.map((highlight) => (
            <div key={highlight} className="flex items-start gap-3">
              <span className="mt-0.5 shrink-0 text-base font-bold text-[#64D721]">
                ✓
              </span>

              <p className="text-sm font-medium leading-6 text-[#003B73] sm:text-base">
                {highlight}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}