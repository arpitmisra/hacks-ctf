import Image from "next/image"

export function Hero() {
  return (
    <section className="section relative min-h-screen flex items-center py-16">
      <div className="grid md:grid-cols-2 gap-16 lg:gap-12 items-center">
        <div className="space-y-8 max-w-xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-wide leading-none mb-4">
            <span className="block text-[#ff69e5] mb-1">HACKS</span>
            <span className="block text-[#c6ff27] mb-1">HACKATHON</span>
            <span className="block letter-spacing-wider">WEEK</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-prose tracking-wide leading-snug">
            Join our online Design Hackathon to showcase your creativity, 
            tackle unique challenges, and win incredible prizes!
          </p>

          <div>
            <a 
              href="#register" 
              className="inline-block px-8 py-4 bg-[#ff2bd6] text-white font-bold uppercase tracking-wider rounded-lg hover:opacity-90 transition"
            >
              Register Today
            </a>
          </div>
        </div>
 
        <div className="relative ml-2">
          <Image
            src="/images/hacks-hero.png"
            alt="Hacks Hero Illustration"
            width={1400}
            height={1600}
            className="w-full h-auto max-w-[1400px] xl:max-w-[1400px] ml-auto translate-x-24"
            priority
          />
        </div>
      </div>
    </section>
  )
}
