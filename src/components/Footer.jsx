function Footer() {
  return (
    <footer className="bg-zinc-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <h2 className="text-5xl md:text-7xl font-black mb-12">
          FITPRO
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <p className="text-zinc-400">
              Elite fitness. Premium coaching.
              Extraordinary results.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">
              Navigation
            </h3>

            <div className="space-y-2 text-zinc-400">
              <p>Programs</p>
              <p>Pricing</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">
              Follow
            </h3>

            <div className="space-y-2 text-zinc-400">
              <p>Instagram</p>
              <p>LinkedIn</p>
              <p>YouTube</p>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-zinc-500">
          © 2026 FITPRO. All rights reserved.
        </div>

      </div>

    </footer>
  );
}

export default Footer;