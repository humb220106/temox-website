import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ElectricalIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="3.5" width="16" height="9" rx="1" />
      <circle cx="8" cy="8" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="12" cy="8" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="16" cy="8" r="0.8" fill="currentColor" stroke="none" />
      <path d="M13 14.5 9.5 19.5h3L11 21.5l4.5-5.5h-3z" />
    </svg>
  );
}

export function SolarIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20h16" />
      <path d="M5.5 20V13l6.5-3 6.5 3v7" />
      <path d="M5.5 15h13M5.5 17.5h13" />
      <path d="M12 3v2.2M8 4.6l1.1 1.9M16 4.6l-1.1 1.9" />
    </svg>
  );
}

export function SecurityIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5 5 6v5.2c0 4.3 2.9 7.4 7 9.3 4.1-1.9 7-5 7-9.3V6z" />
      <circle cx="12" cy="10.5" r="2.4" />
      <path d="M12 8.6v0" />
      <circle cx="12" cy="10.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function HotelIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3.5 19V8.5" />
      <path d="M3.5 13.5h17V19" />
      <path d="M3.5 13.5V11a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2.5" />
      <circle cx="17.5" cy="9.5" r="2.7" />
      <path d="M17.5 8.2v1.3l1 0.7" />
    </svg>
  );
}

export function FabricationIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 19 14 10" />
      <path d="M12.5 6.5 17.5 11.5" />
      <path d="M15 4l2 2-1.2 1.2-2-2z" />
      <path d="M18 15.5c1 .6 1.6 1.6 1.6 2.6 0 .7-.5 1.2-1.1.9-.5-.2-.6-.8-.3-1.3" />
      <path d="M19.5 14.2c.9.3 1.6 1 1.9 1.9" />
    </svg>
  );
}

export function LogisticsIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="2.5" y="8" width="10.5" height="8" rx="0.8" />
      <path d="M13 11h3.2L19.5 14v2h-6.5" />
      <circle cx="6" cy="17.3" r="1.4" />
      <circle cx="16" cy="17.3" r="1.4" />
    </svg>
  );
}

export function RealEstateIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20V9.5L12 4l8 5.5V20" />
      <path d="M4 20h16" />
      <rect x="10" y="13.5" width="4" height="6.5" />
      <path d="M7.5 11h1.2M15.3 11h1.2" />
    </svg>
  );
}

export const serviceIcons = {
  "electrical-installation": ElectricalIcon,
  "solar-energy-inverters": SolarIcon,
  "elv-security-systems": SecurityIcon,
  "hotel-automation": HotelIcon,
  "fabrication-works": FabricationIcon,
  logistics: LogisticsIcon,
  "real-estate": RealEstateIcon,
} as const;

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5.5 8.5 12 15l6.5-6.5" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3.5h3l1.2 4-2 1.5a11 11 0 0 0 5.8 5.8l1.5-2 4 1.2v3a1.5 1.5 0 0 1-1.6 1.5C11.5 18.2 5.8 12.5 4.5 6.1 4.4 5.3 5 4.5 6 3.5z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="1.2" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s-6.5-6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 12.5 9 17l10.5-11" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}
