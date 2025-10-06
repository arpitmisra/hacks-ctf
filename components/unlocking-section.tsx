import Image from 'next/image'

export function UnlockingSection() {
  return (
    <section className="section relative min-h-screen flex items-center py-16 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex items-center justify-between relative">
          {/* Left Image */}
          <div className="absolute left-0 w-[250px] lg:w-[350px]">
            <Image
              src="/images/runner[1].png"
              alt="Runner illustration"
              width={400}
              height={400}
              className="w-full h-auto"
              priority
            />
          </div>

          {/* Center Content */}
          <div className="max-w-2xl mx-auto text-center px-8 relative z-10">
            <div className="text-xs text-[#c6ff27] tracking-widest mb-6">10 FEB - 12 FEB 2023</div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 bg-gradient-to-r from-[#ff69e5] to-white bg-clip-text text-transparent uppercase leading-none tracking-wide">
              Unlocking The Metaverse
            </h2>
            <a 
              href="#learn-more"
              className="inline-block px-6 py-3 bg-white text-[#19002b] font-bold uppercase text-sm tracking-wider rounded-lg hover:opacity-90 transition"
            >
              Learn More
            </a>
          </div>

          {/* Right Image */}
          <div className="absolute right-0 w-[250px] lg:w-[350px]">
            <Image
              src="/images/guy2[1].png"
              alt="Guy illustration"
              width={400}
              height={400}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}