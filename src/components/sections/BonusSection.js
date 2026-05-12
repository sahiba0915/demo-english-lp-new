import Image from "next/image";
import HeroCTA from "@/components/interactive/HeroCTA";

export default function BonusSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-20 relative overflow-hidden" style={{ backgroundColor: '#F9FAFB' }}>
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6" style={{ color: '#0F172A' }}>
            Get these amazing bonuses when you join today
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12 items-stretch">
          <div className="bg-white rounded-2xl p-6 sm:p-8 relative h-full flex flex-col items-center shadow-lg hover:shadow-xl transition-all duration-200 border-2 border-gray-200 hover:border-gray-300">
            <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-1 rounded-md text-xs sm:text-sm font-extrabold shadow-md" style={{ backgroundColor: '#94A3B8', color: '#FFFFFF' }}>
              Bonus 1
            </div>
            <div className="pt-4 rounded-md flex flex-col gap-3 sm:gap-4 flex-1 w-full text-center">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2" style={{ color: '#0F172A' }}>
                The Negotiator&apos;s Edge: Strategic Conversations to Master
                The Deal (Handbook)
              </h3>
              <div className="mx-auto border-2 px-6 py-2 rounded-xl font-bold shadow-sm" style={{ backgroundColor: '#F1F5F9', borderColor: '#CBD5E1', color: '#64748B', cursor: 'default' }}>
                ₹599
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 relative h-full flex flex-col items-center shadow-lg hover:shadow-xl transition-all duration-200 border-2 border-gray-200 hover:border-gray-300">
            <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-1 rounded-md text-xs sm:text-sm font-extrabold shadow-md" style={{ backgroundColor: '#94A3B8', color: '#FFFFFF' }}>
              Bonus 2
            </div>
            <div className="pt-4 rounded-md flex flex-col gap-3 sm:gap-4 flex-1 w-full text-center">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2" style={{ color: '#0F172A' }}>
                The Clapingo Office Talk Guidebook: Smart &amp; Professional
                Responses for Everyday Work Scenarios (Handbook)
              </h3>
              <div className="mx-auto border-2 px-6 py-2 rounded-xl font-bold shadow-sm" style={{ backgroundColor: '#F1F5F9', borderColor: '#CBD5E1', color: '#64748B', cursor: 'default' }}>
                ₹599
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 relative h-full flex flex-col items-center shadow-lg hover:shadow-xl transition-all duration-200 border-2 border-gray-200 hover:border-gray-300">
            <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-1 rounded-md text-xs sm:text-sm font-extrabold shadow-md" style={{ backgroundColor: '#94A3B8', color: '#FFFFFF' }}>
              Bonus 3
            </div>
            <div className="pt-4 rounded-md flex flex-col gap-3 sm:gap-4 flex-1 w-full text-center">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2" style={{ color: '#0F172A' }}>
                Phrases &amp; Idioms to Make You Sound Smarter at Work
                (Handbook)
              </h3>
              <div className="mx-auto border-2 px-6 py-2 rounded-xl font-bold shadow-sm" style={{ backgroundColor: '#F1F5F9', borderColor: '#CBD5E1', color: '#64748B', cursor: 'default' }}>
                ₹399
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 relative h-full flex flex-col items-center shadow-lg hover:shadow-xl transition-all duration-200 border-2 border-gray-200 hover:border-gray-300">
            <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-1 rounded-md text-xs sm:text-sm font-extrabold shadow-md" style={{ backgroundColor: '#94A3B8', color: '#FFFFFF' }}>
              Bonus 4
            </div>
            <div className="pt-4 rounded-md flex flex-col gap-3 sm:gap-4 flex-1 w-full text-center">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2" style={{ color: '#0F172A' }}>
                100+ implementable productivity
                <br />
                hacks
              </h3>
              <div className="mx-auto border-2 px-6 py-2 rounded-xl font-bold shadow-sm" style={{ backgroundColor: '#F1F5F9', borderColor: '#CBD5E1', color: '#64748B', cursor: 'default' }}>
                ₹999
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-4">
          <HeroCTA />
        </div>
      </div>
    </section>
  );
}


