import { useState } from "react";

function Programs() {
  const programs = [
    {
      title: "Weight Loss",
      desc: "Burn fat efficiently with personalized workouts and nutrition plans.",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200",
    },
    {
      title: "Muscle Gain",
      desc: "Build strength, size and confidence through elite coaching.",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200",
    },
    {
      title: "Body Transformation",
      desc: "Completely reinvent your body and lifestyle with a structured roadmap.",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200",
    },
  ];

  const [activeImage, setActiveImage] = useState(programs[0].image);

  return (
    <section className="bg-zinc-950 text-white py-32 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="mb-20">
          <p className="text-yellow-400 uppercase tracking-[8px] mb-4">
            Programs
          </p>

          <h2 className="text-5xl md:text-7xl font-black">
            ELITE TRAINING
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image Side */}

          <div className="h-[500px] rounded-3xl overflow-hidden">
            <img
              src={activeImage}
              alt=""
              className="w-full h-full object-cover hover:scale-105 transition duration-700"
            />
          </div>

          {/* Program List */}

          <div className="space-y-8">

            {programs.map((program, index) => (
              <div
                key={index}
                onMouseEnter={() => setActiveImage(program.image)}
                className="group border-b border-white/10 pb-8 cursor-pointer"
              >
                <div className="flex justify-between items-center">

                  <h3 className="text-3xl md:text-5xl font-bold group-hover:text-yellow-400 transition">
                    {program.title}
                  </h3>

                  <span className="text-4xl text-yellow-400 opacity-0 group-hover:opacity-100 transition">
                    →
                  </span>

                </div>

                <p className="text-zinc-400 mt-4 max-w-lg">
                  {program.desc}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Programs;