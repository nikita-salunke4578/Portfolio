import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-pine/10 px-5 py-8 text-center text-sm text-pine/70">
      © {new Date().getFullYear()} {profile.name}. All rights reserved.
    </footer>
  );
}
