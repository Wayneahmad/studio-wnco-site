const gamers = [
  {
    name: "Viper",
    role: "IGL • EU",
    img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Astra",
    role: "Entry • NA",
    img: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Kodiak",
    role: "Anchor • EU",
    img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Rook",
    role: "Support • NA",
    img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Nova",
    role: "Flex • EU",
    img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Havoc",
    role: "Entry • EU",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80&auto=format&fit=crop",
  },
];

export default function Gamers() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Our Gamers
          </h1>
          <p className="mt-2 text-white/70">
            Meet the squad. Cross-platform, zero toxicity, high standards.
          </p>
        </div>
        <div className="hidden sm:block text-sm text-white/60">
          {gamers.length} members
        </div>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gamers.map((g) => (
          <article
            key={g.name}
            className="group overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={g.img}
                alt={g.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold">{g.name}</h3>
              <p className="text-sm text-white/70">{g.role}</p>
            </div>
          </article>
        ))}
      </div>

      {/* subtle info card */}
      <div className="mt-10 rounded-2xl bg-white/[0.04] ring-1 ring-white/10 p-5">
        <p className="text-sm text-white/70">
          Want to be featured here? Recruitment opens soon—keep an eye on the
          home page.
        </p>
      </div>
    </section>
  );
}
