import Link from "next/link";
import type { Service } from "@/data/services";
import { serviceIcons } from "./Icons";
import { ArrowUpRightIcon } from "./Icons";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon];

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex flex-col justify-between border border-line bg-white p-6 transition-colors hover:border-cyan"
    >
      <div>
        <div className="flex h-11 w-11 items-center justify-center border border-navy/15 text-navy group-hover:border-cyan group-hover:text-cyan-deep">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-lg font-semibold text-navy">
          {service.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {service.shortDesc}
        </p>
      </div>
      <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-cyan-deep">
        Learn more
        <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </Link>
  );
}
