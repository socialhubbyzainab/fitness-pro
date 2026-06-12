function Transformation() {
  const goals = [
    {
      title: "LOSE FAT",
      description:
        "Burn excess fat and reveal a lean, athletic physique.",
      image:
        "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200",
      stat: "-15 KG",
    },
    {
      title: "GAIN MUSCLE",
      description:
        "Build strength, size and a powerful physique.",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200",
      stat: "+8 KG",
    },
    {
      title: "BOOST STAMINA",
      description:
        "Improve endurance, energy and overall performance.",
      image:
        "https://images.unsplash.com/photo-1483721310020-03333e577078?w=1200",
      stat: "+60%",
    },
    {
      title: "BUILD CONFIDENCE",
      description:
        "Transform your mindset as much as your body.",
      image:
        "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1200",
      stat: "100%",
    },
  ];

  return (
    <section className="bg-black text-white py-32 px-6">
      <div className="max-w-7xl mx-auto">

        <p className="text-yellow-400 uppercase tracking-[8px] mb-4">
          Transformations
        </p>

        <h2 className="text-5xl md:text-7xl font-black mb-20">
          WHAT WILL YOU
          <br />
          BECOME?
        </h2>

        <div className="space-y-24">

          {goals.map((goal, index) => (
            <div
              key={index}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div className="overflow-hidden rounded-3xl">
                <img
                  src={goal.image}
                  alt={goal.title}
                  className="w-full h-[500px] object-cover hover:scale-110 transition duration-700"
                />
              </div>

              <div>
                <p className="text-yellow-400 text-6xl font-black mb-6">
                  {goal.stat}
                </p>

                <h3 className="text-4xl md:text-6xl font-black mb-6">
                  {goal.title}
                </h3>

                <p className="text-zinc-400 text-lg max-w-xl">
                  {goal.description}
                </p>

                <button className="mt-8 border border-white/20 px-8 py-4 rounded-full hover:bg-white hover:text-black transition">
                  Learn More
                </button>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Transformation;