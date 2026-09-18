import Link from "next/link";
import Container from "./Container";
import Logo from "./Logo";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white/75">
      <Container className="grid gap-10 py-16 md:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <Logo className="h-9 w-9" />
            <span className="font-display text-[15px] font-bold leading-tight text-white">
              TEMOX
              <span className="block text-[10px] font-medium tracking-[0.04em] text-white/60">
                SERVICES LIMITED
              </span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            {site.tagline}
          </p>
          <div className="mt-5 flex gap-4">
            {site.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="text-xs font-medium text-white/55 hover:text-cyan"
                aria-label={s.label}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Quick links</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/60">
            <li><Link href="/" className="hover:text-cyan">Home</Link></li>
            <li><Link href="/about" className="hover:text-cyan">About Us</Link></li>
            <li><Link href="/services" className="hover:text-cyan">Services</Link></li>
            <li><Link href="/projects" className="hover:text-cyan">Projects</Link></li>
            <li><Link href="/contact" className="hover:text-cyan">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Services</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/60">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="hover:text-cyan">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            <li className="flex items-start gap-2.5">
              <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
              <span>{site.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <PhoneIcon className="h-4 w-4 shrink-0 text-cyan" />
              <a href={site.phoneHref} className="hover:text-cyan">{site.phone}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <MailIcon className="h-4 w-4 shrink-0 text-cyan" />
              <a href={`mailto:${site.email}`} className="hover:text-cyan">{site.email}</a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-line-dark">
        <Container className="flex flex-col gap-2 py-5 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Temox Services Limited. All rights reserved.</p>
          <p>CAC-registered engineering & services company — Abuja, Nigeria.</p>
        </Container>
      </div>
    </footer>
  );
}
