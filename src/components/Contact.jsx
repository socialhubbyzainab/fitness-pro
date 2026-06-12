function Contact() {
  return (
    <section className="bg-black text-white py-32 px-6">

      <div className="max-w-5xl mx-auto text-center">

        <p className="text-yellow-400 uppercase tracking-[8px] mb-4">
          Contact
        </p>

        <h2 className="text-5xl md:text-7xl font-black mb-12">
          READY TO
          <br />
          TRANSFORM?
        </h2>

        <div className="grid gap-6">

          <input
            type="text"
            placeholder="Your Name"
            className="bg-zinc-900 p-5 rounded-2xl"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="bg-zinc-900 p-5 rounded-2xl"
          />

          <textarea
            rows="5"
            placeholder="Tell us your goals"
            className="bg-zinc-900 p-5 rounded-2xl"
          />

          <button className="bg-yellow-400 text-black py-5 rounded-2xl font-bold hover:scale-105 transition">
            START YOUR JOURNEY
          </button>

        </div>

      </div>

    </section>
  );
}

export default Contact;