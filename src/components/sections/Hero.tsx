import Image from "next/image";
import { profile } from "@/data/profile";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-16 md:grid-cols-[1.2fr_1fr] md:px-8 md:pt-24"
    >
      <div>
        <p className="hero-rise text-lg">Hi, I&apos;m</p>
        <h1
          className="hero-rise font-display text-5xl font-extrabold leading-[1.05] md:text-7xl"
          style={{ animationDelay: "0.1s" }}
        >
          {profile.name}
        </h1>
        <p
          className="hero-rise mt-3 font-display text-2xl font-semibold text-cobalt"
          style={{ animationDelay: "0.2s" }}
        >
          {profile.role}
        </p>
        <p
          className="hero-rise mt-5 max-w-lg text-lg text-pine/80"
          style={{ animationDelay: "0.3s" }}
        >
          {profile.tagline}
        </p>
        <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.4s" }}>
          <Button href="#contact">Get in touch</Button>
          <Button href={profile.resume} target="_blank" rel="noreferrer" variant="secondary">
            Download resume
          </Button>
        </div>
      </div>

      <div className="hero-rise mx-auto w-full max-w-sm" style={{ animationDelay: "0.3s" }}>
        <div className="overflow-hidden rounded-t-full bg-mist">
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={800}
            height={800}
            priority
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
