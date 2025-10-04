export function Passes() {
  return (
    <section id="register" className="section py-16 md:py-20">
      <div className="display text-5xl md:text-6xl outline-white leading-none mb-6">
        Conference <br /> Passes
      </div>

      <div className="hero-card p-6 md:p-8">
        <div className="flex items-center justify-between gap-6 flex-wrap">
          <div>
            <div className="uppercase font-semibold">3 Days Conference Pass</div>
            <p className="text-sm opacity-80">Full access to the entire 3-day programming</p>
          </div>
          <div className="display text-3xl">$60</div>
        </div>

        <form className="mt-6 grid md:grid-cols-[1fr_auto_auto] gap-4">
          <label className="sr-only" htmlFor="discount">
            Discount Code
          </label>
          <input
            id="discount"
            name="discount"
            placeholder="Discount Code"
            className="w-full rounded-md bg-background border px-4 py-3"
          />
          <button type="button" className="btn btn-pink">
            Continue
          </button>
        </form>
      </div>
    </section>
  )
}
