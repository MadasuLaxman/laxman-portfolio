import { ArrowRight, ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { navItems, profile, socialLinks } from "@/content/profile";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { Container } from "./ui";

const icons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: (props: { size?: number }) => <Mail aria-hidden="true" size={props.size ?? 18} />,
};

// Cache Components needs time-dependent values to be cached or deferred explicitly.
async function CurrentYear() {
  "use cache";
  cacheLife("weeks");
  return new Date().getFullYear();
}

const columnHeading = "font-mono text-[0.7rem] tracking-[0.14em] text-fg-subtle uppercase";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border">
      {/* Accent hairline along the top edge. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
      />
      <div aria-hidden="true" className="bg-glow pointer-events-none absolute inset-0 opacity-60" />

      <Container className="relative pt-16 sm:pt-20">
        <div className="reveal grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_minmax(0,1fr)]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="group inline-flex items-center gap-3 rounded-md">
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-lg border border-border-strong bg-surface font-mono text-xs font-semibold text-accent transition-all duration-300 group-hover:-rotate-6 group-hover:border-accent"
              >
                {profile.initials}
              </span>
              <span className="font-semibold tracking-tight">{profile.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-muted">
              {profile.role} in {profile.location}, building LLM systems that are grounded, validated and reliable.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className={columnHeading}>Navigate</h2>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="footer-link group inline-flex items-center gap-1.5 text-sm text-fg-muted">
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 -translate-x-1.5 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-accent group-hover:opacity-100"
                    />
                    <span className="footer-underline -ml-5 transition-[margin] duration-300 group-hover:ml-0">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={columnHeading}>Elsewhere</h2>
            <ul className="mt-4 space-y-2.5">
              {socialLinks.map((link) => {
                const Icon = icons[link.label];
                const external = link.label !== "Email";
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="footer-link group inline-flex items-center gap-2.5 text-sm text-fg-muted"
                    >
                      <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-surface transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/60 group-hover:text-accent">
                        <Icon size={15} />
                      </span>
                      <span className="footer-underline">{external ? link.label : link.handle}</span>
                      {external ? (
                        <>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                          <span className="sr-only">(opens in a new tab)</span>
                        </>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 border-t border-border py-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-fg-subtle">
            © <CurrentYear /> {profile.name}
          </p>
          <a href="#main" className="footer-link group inline-flex items-center gap-2 font-mono text-xs text-fg-muted">
            Back to top
            <span className="flex size-7 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/60 group-hover:text-accent">
              <ArrowUp aria-hidden="true" className="size-3.5" />
            </span>
          </a>
        </div>
      </Container>

      {/* Oversized wordmark, cropped by the bottom edge. Decorative. */}
      <p
        aria-hidden="true"
        className="footer-wordmark pointer-events-none relative -mb-[0.22em] text-center font-semibold leading-none tracking-[-0.05em] whitespace-nowrap select-none"
      >
        {profile.name}
      </p>
    </footer>
  );
}
