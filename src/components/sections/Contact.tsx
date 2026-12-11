import { profile } from "@/data/profile";
import Button from "@/components/ui/Button";

export default function Contact() {
  return (
    <section id="contact" className="bg-pine px-5 py-20 text-paper md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-bold md:text-5xl">
          Have a role or an idea in mind?
        </h2>
        <p className="mt-3 max-w-xl text-paper/80">
          I&apos;m looking for backend and full-stack roles. Send me a message and I&apos;ll reply soon.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={`mailto:${profile.email}`} className="!bg-butter !text-pine">
            Email me
          </Button>
          <Button
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            variant="secondary"
            className="!border-paper/40 !text-paper"
          >
            Call {profile.phone}
          </Button>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
          {profile.socials.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noreferrer" className="underline">
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
