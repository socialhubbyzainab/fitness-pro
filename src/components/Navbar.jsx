function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-black/20">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between">
        <h1 className="text-white text-2xl font-bold">FITPRO</h1>

        <ul className="hidden md:flex gap-8 text-white">
          <li>Programs</li>
          <li>Pricing</li>
          <li>Contact</li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;