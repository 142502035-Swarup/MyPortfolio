import Image from "next/image";

const logos = [
  { src: "/logos/python.svg", r: 130 },
  { src: "/logos/pytorch.svg", r: 160 },
  { src: "/logos/tensorflow.svg", r: 190 },
  { src: "/logos/sklearn.svg", r: 220 },
  { src: "/logos/ml.svg", r: 150 },
  { src: "/logos/deep_learning.svg", r: 180 },
];

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative text-center pt-24"
    >
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="relative">
        {/* Orbiting Logos */}
        <div className="relative w-96 h-96">
          {logos.map((logo, i) => {
            const angle = (i / logos.length) * 2 * Math.PI;
            const x = Math.cos(angle) * logo.r;
            const y = Math.sin(angle) * logo.r;

            return (
              <div
                key={i}
                className="absolute orbit bg-slate-800/70 backdrop-blur-sm rounded-full p-2 shadow-lg"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <Image src={logo.src} alt="logo" width={40} height={40} />
              </div>
            );
          })}
        </div>

        {/* Profile photo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="rounded-full overflow-hidden w-44 h-44 shadow-[0_0_40px_rgba(16,185,129,0.7)] border border-emerald-400">
            <Image
              src="/me/profile.jpg"
              alt="Vikram"
              width={200}
              height={200}
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-16 px-4 max-w-xl">
        <h2 className="text-4xl font-bold text-emerald-400">Vikram</h2>
        <p className="text-xl mt-2">Data Scientist • Machine Learning Engineer • AI Developer</p>
        <p className="text-slate-300 mt-4">
          I build intelligent ML systems, automation pipelines, and AI-powered applications.
        </p>
      </div>
    </section>
  );
}
