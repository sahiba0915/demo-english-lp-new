import HeroCTA from "@/components/interactive/HeroCTA";

export default function CreatorsSection() {
  return (
    <section className="py-16 px-6 lg:px-20" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Partnering with India&apos;s Leading Creators
          </h2>
          <p className="text-lg" style={{ color: '#64748B' }}>
            Together, we&apos;re shaping a generation of confident English
            speakers across the country.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="bg-white rounded-lg p-4 shadow-lg max-w-2xl w-full">
            <div className="aspect-video rounded-lg overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/U0BhwBe4kMg"
                title="Clapingo with top creators"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <HeroCTA />
        </div>
      </div>
    </section>
  );
}


