import Image from "next/image"

export function Hero() {
  return (
    <section className="section py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <p className="display text-4xl md:text-6xl leading-none">
            <span className="block outline-white">Meta</span>
            <span className="block text-[color:var(--brand-green)]">Hackathon</span>
            <span className="block">Week</span>
          </p>

          <p className="text-base leading-relaxed max-w-prose">
            Join our online CTF to showcase your offensive, defensive, and reversing skills. Tackle unique challenges
            and win incredible prizes!
          </p>

          <div className="flex items-center gap-3">
            <a href="#register" className="btn btn-pink">
              Register Today
            </a>
            <a href="#learn-more" className="btn btn-green">
              Learn More
            </a>
          </div>
        </div>

        <div className="hero-card p-4 md:p-6">
          <Image
            src={"/placeholder.svg?height=520&width=520&query=abstract%20ctf%20illustration"}
            alt="CTF abstract hero illustration"
            width={520}
            height={520}
            className="w-full h-auto"
            priority
          />
        </div>
      </div>
    </section>
  )
}
