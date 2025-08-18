import Image from "next/image";

export function HeroSection({ title, subtitle, image, cta }: { title: string; subtitle: string; image: string; cta?: { label: string; href: string } }) {
  return (
    <section className="w-full bg-[var(--primary-dark)] text-[var(--foreground)] py-16 px-8 flex flex-col md:flex-row gap-8 items-center justify-center max-w-6xl mx-auto rounded-lg shadow-lg">
      <div className="flex-1 max-w-lg">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">{title}</h1>
        <p className="mb-8 text-lg text-gray-300">{subtitle}</p>
        {cta && (
          <a href={cta.href} className="inline-block bg-[var(--secondary-green)] text-white px-8 py-3 rounded-full font-semibold shadow hover:bg-green-700 transition">
            {cta.label}
          </a>
        )}
      </div>
      <div className="flex-1 max-w-xl flex justify-center">
        <Image src={image} alt="Hero" width={500} height={320} className="rounded-xl object-cover shadow-lg" />
      </div>
    </section>
  );
}
