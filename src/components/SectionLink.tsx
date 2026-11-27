"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { localPath, type Locale } from "@/lib/i18n";

function subscribe(update: () => void) {
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  return () => {
    window.removeEventListener("hashchange", update);
    window.removeEventListener("popstate", update);
  };
}

export function SectionLink({ locale, section, className, children, navigation }: { locale: Locale; section: string; className?: string; children: ReactNode; navigation?: boolean }) {
  const pathname = usePathname();
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const activeSection = pathname === localPath(locale) && hash === "#about" ? "about" : "work";

  // Next.js skips scrolling when the URL hash is already #section.
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const onHome = window.location.pathname.replace(/\/$/, "") === localPath(locale);
    const target = document.getElementById(section);
    if (!onHome || !target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    if (window.location.hash !== `#${section}`) {
      window.history.pushState(null, "", `${window.location.pathname}${window.location.search}#${section}`);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }

  return <Link href={localPath(locale, `/#${section}`)} className={className} aria-current={navigation && activeSection === section ? "location" : undefined} onClick={handleClick}>{children}</Link>;
}
