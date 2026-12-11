import { profile } from "@/data/profile";

const links = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-pine/10 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="font-display text-lg font-bold">
          {profile.firstName}
        </a>
        <ul className="hidden gap-6 text-sm font-medium md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-cobalt">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-butter px-4 py-2 text-sm font-semibold hover:brightness-95"
        >
          Resume
        </a>
      </nav>
    </header>
  );
}
