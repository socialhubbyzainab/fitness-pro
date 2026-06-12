function Pricing() {
  return (
    <section className="bg-zinc-950 text-white py-32 px-6">

      <div className="max-w-7xl mx-auto">

        <p className="text-yellow-400 uppercase tracking-[8px] mb-4">
          Membership
        </p>

        <h2 className="text-5xl md:text-7xl font-black mb-20">
          CHOOSE YOUR PLAN
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="border border-white/10 p-10 rounded-3xl">
            <h3 className="text-3xl font-bold mb-4">Basic</h3>
            <p className="text-5xl font-black mb-6">₹999</p>
            <p className="text-zinc-400">
              Gym access and beginner guidance.
            </p>
          </div>

          <div className="border border-yellow-400 p-10 rounded-3xl bg-yellow-400 text-black scale-105">
            <h3 className="text-3xl font-bold mb-4">Premium</h3>
            <p className="text-5xl font-black mb-6">₹2999</p>
            <p>
              Personal coaching and nutrition.
            </p>
          </div>

          <div className="border border-white/10 p-10 rounded-3xl">
            <h3 className="text-3xl font-bold mb-4">Elite</h3>
            <p className="text-5xl font-black mb-6">₹5999</p>
            <p className="text-zinc-400">
              Complete transformation program.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Pricing;