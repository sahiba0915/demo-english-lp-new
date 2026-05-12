import HeroCTA from "@/components/interactive/HeroCTA";

export default function VideoTestimonialsSection() {
  return (
    <section className="py-16 px-6 lg:px-20" style={{ backgroundColor: '#F9FAFB' }}>
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>
          Trusted by Over <span style={{ color: '#2A6F4A ' }}>2 lacs+ </span>{" "}
          English Learners
        </h2>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-4 shadow-lg border border-purple-200">
            <div className="aspect-video rounded-lg overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/HA-1p_H7xZw"
                title="Clapingo learner testimonial"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-lg border border-purple-200">
            <div className="aspect-video rounded-lg overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/dffFjxcEtaQ"
                title="Clapingo success story"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="lg:hidden mt-8">
          <div className="bg-white rounded-lg p-4 shadow-lg border border-purple-200 mb-6">
            <div className="aspect-video rounded-lg overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/HA-1p_H7xZw"
                title="Clapingo learner testimonial"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-lg border border-purple-200">
            <div className="aspect-video rounded-lg overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/dffFjxcEtaQ"
                title="Clapingo success story"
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


