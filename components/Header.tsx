"use client";

import Link from "next/link";
import { useState } from "react";
import Container from "./Container";
import Button from "./Button";
import Logo from "./Logo";
import { services } from "@/data/services";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "./Icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/80">
      <Container className="flex h-[72px] items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <Logo className="h-9 w-9" />
          <span className="font-display text-[15px] font-bold leading-tight text-navy">
            TEMOX
            <span className="block text-[10px] font-medium tracking-[0.04em] text-ink-soft">
              SERVICES LIMITED
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-ink hover:text-cyan-deep">
            Home
          </Link>
          <Link href="/about" className="text-sm font-medium text-ink hover:text-cyan-deep">
            About
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              className="flex items-center gap-1 text-sm font-medium text-ink hover:text-cyan-deep"
            >
              Services
              <ChevronDownIcon className="h-3.5 w-3.5" />
            </Link>
            {servicesOpen ? (
              <div className="absolute left-1/2 top-full w-[300px] -translate-x-1/2 border border-line bg-white pt-1 shadow-[0_16px_32px_-16px_rgba(11,37,69,0.25)]">
                <ul className="py-2">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="block px-4 py-2.5 text-sm text-ink hover:bg-paper-dim hover:text-cyan-deep"
                      >
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-line px-4 py-3">
                  <Link
                    href="/services"
                    className="text-sm font-semibold text-navy hover:text-cyan-deep"
                  >
                    View all services
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          <Link href="/projects" className="text-sm font-medium text-ink hover:text-cyan-deep">
            Projects
          </Link>
          <Link href="/contact" className="text-sm font-medium text-ink hover:text-cyan-deep">
            Contact
          </Link>
        </nav>

        <div className="hidden md:block">
          <Button href="/contact" variant="primary">
            Get a Quote
          </Button>
        </div>

        <button
          type="button"
          className="text-navy md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </Container>

      {mobileOpen ? (
        <div className="border-t border-line bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded px-2 py-2.5 text-sm font-medium text-ink hover:bg-paper-dim"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <p className="mt-2 px-2 text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Services
            </p>
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="rounded px-2 py-2 text-sm text-ink-soft hover:bg-paper-dim hover:text-ink"
                onClick={() => setMobileOpen(false)}
              >
                {service.name}
              </Link>
            ))}
            <Button href="/contact" variant="primary" className="mt-4 w-full">
              Get a Quote
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
