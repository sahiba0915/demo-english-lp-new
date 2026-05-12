import Image from "next/image";

const companies = [
  "https://r2cdn.clapingo.com/Tata_Consultancy_Services_Logo.webp",
  "https://r2cdn.clapingo.com/Cisco_logo.webp",
  "https://r2cdn.clapingo.com/Google_2015_logo.webp",
  "https://r2cdn.clapingo.com/IBM_logo.webp",
  "https://r2cdn.clapingo.com/Infosys_logo.webp",
  "https://r2cdn.clapingo.com/Microsoft_logo.webp",
];

export default function CompaniesSection() {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-20 overflow-hidden" style={{ backgroundColor: '#F9FAFB' }}>
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Top Companies
          </h2>
          <p className="text-base sm:text-lg" style={{ color: '#64748B' }}>
            Where our Learners Work
          </p>
        </div>

        <div className="overflow-hidden" aria-label="Companies where our learners work">
          <div className="flex animate-scroll">
            {companies.map((company, index) => (
              <div
                key={`first-${index}`}
                className="bg-white rounded-lg p-4 shadow-lg hover:shadow-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 flex items-center justify-center h-20 mx-4 min-w-[200px]"
              >
                <Image
                  src={company}
                  alt={`Company logo ${index + 1}`}
                  width={120}
                  height={48}
                  className="max-h-12 max-w-full object-contain"
                  loading="lazy"
                  sizes="120px"
                  quality={85}
                />
              </div>
            ))}
            {companies.map((company, index) => (
              <div
                key={`second-${index}`}
                className="bg-white rounded-lg p-4 shadow-lg hover:shadow-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 flex items-center justify-center h-20 mx-4 min-w-[200px]"
              >
                <Image
                  src={company}
                  alt={`Company logo ${index + 1}`}
                  width={120}
                  height={48}
                  className="max-h-12 max-w-full object-contain"
                  loading="lazy"
                  sizes="120px"
                  quality={85}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


