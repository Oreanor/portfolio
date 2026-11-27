import Link from "next/link";
import { profile } from "@/content/profile";
import { Arrow } from "./Arrow";
import { copy, localPath, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SectionLink } from "./SectionLink";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Header({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={localPath(locale)} className="brand" aria-label={`Sergei Nikonets — ${t.home}`}>
          <span className="monogram" aria-hidden="true">SN</span>
          <span>{profile.name}<small>{t.brandRole}</small></span>
        </Link>
        <nav aria-label={t.nav}>
          <SectionLink locale={locale} section="work" navigation>{t.work}</SectionLink>
          <SectionLink locale={locale} section="about" navigation>{t.about}</SectionLink>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow diagonal /></a>
        </nav>
        <div className="header-actions">
          <LanguageSwitcher locale={locale} label={t.language} />
          <ThemeSwitcher label={t.darkTheme} locale={locale} />
        </div>
      </div>
    </header>
  );
}
