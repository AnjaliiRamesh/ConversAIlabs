import { sectionIds } from "../data";

type Props = { active: string };

export default function Navbar({ active }: Props) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <a href="#hero" className="text-xl font-extrabold tracking-wider text-orange-400">
          BuildCraft
        </a>
        <div className="hidden gap-6 md:flex">
          {sectionIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`text-sm font-semibold uppercase tracking-wide transition ${active === id ? "text-orange-400" : "text-zinc-300 hover:text-white"}`}
            >
              {id}
            </a>
          ))}
        </div>
        <a href="#contact" className="rounded-md bg-orange-500 px-4 py-2 text-sm font-bold text-zinc-950 transition hover:bg-orange-400">
          Get Quote
        </a>
      </nav>
    </header>
  );
}
