import Image from "next/image";

/** Single hero ground photo. No carousel. */
export function HeroBackdrop() {
  return (
    <div className="absolute inset-0" aria-hidden>
      <Image
        src="/hero-dholera.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 z-[1] bg-[linear-gradient(115deg,rgba(11,35,25,0.72)_0%,rgba(15,51,38,0.42)_42%,rgba(15,51,38,0.2)_72%,rgba(107,74,47,0.22)_100%)]" />
      <div className="absolute inset-0 z-[1] bg-[linear-gradient(to_top,rgba(11,35,25,0.55)_0%,transparent_44%)]" />
    </div>
  );
}
