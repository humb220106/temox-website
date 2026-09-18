import type { ServiceId } from "./services";

export interface Project {
  slug: string;
  title: string;
  category: ServiceId;
  categoryLabel: string;
  location: string;
  description: string;
}

export const projects: Project[] = [
  {
    slug: "estate-power-distribution-dakwo",
    title: "Full power distribution upgrade — residential estate",
    category: "electrical-installation",
    categoryLabel: "Electrical Installation",
    location: "Dakwo District, Abuja",
    description:
      "Panel board replacement, re-cabling and ATS installation across a 24-unit residential estate, completed in phases without cutting power to occupied units.",
  },
  {
    slug: "office-wiring-central-business",
    title: "New-build wiring for a 6-floor office complex",
    category: "electrical-installation",
    categoryLabel: "Electrical Installation",
    location: "Central Business District, Abuja",
    description:
      "Full electrical design and installation from incoming supply to floor distribution boards, ahead of tenant fit-out.",
  },
  {
    slug: "hybrid-solar-guzape-residence",
    title: "15kW hybrid solar and battery installation",
    category: "solar-energy-inverters",
    categoryLabel: "Solar Energy & Inverters",
    location: "Guzape, Abuja",
    description:
      "Energy audit, rooftop panel mounting and hybrid inverter installation sized to carry the full household load through extended outages.",
  },
  {
    slug: "commercial-solar-plaza-wuse",
    title: "Solar backup for a multi-tenant retail plaza",
    category: "solar-energy-inverters",
    categoryLabel: "Solar Energy & Inverters",
    location: "Wuse II, Abuja",
    description:
      "Ground-mount solar array with battery backup covering shared plaza loads — lighting, security systems and common-area power.",
  },
  {
    slug: "cctv-access-control-warehouse",
    title: "Perimeter CCTV and access control rollout",
    category: "elv-security-systems",
    categoryLabel: "ELV & Security Systems",
    location: "Idu Industrial Area, Abuja",
    description:
      "IP camera coverage across a logistics yard and warehouse, integrated with card-based access control at all entry points.",
  },
  {
    slug: "fire-alarm-structured-cabling-school",
    title: "Fire alarm and structured cabling for a school campus",
    category: "elv-security-systems",
    categoryLabel: "ELV & Security Systems",
    location: "Gwarinpa, Abuja",
    description:
      "Zoned fire detection across classroom blocks paired with structured data cabling for the campus network, delivered ahead of term start.",
  },
  {
    slug: "smart-rooms-boutique-hotel",
    title: "Smart-room retrofit — 40-room boutique hotel",
    category: "hotel-automation",
    categoryLabel: "Hotel Automation",
    location: "Maitama, Abuja",
    description:
      "Occupancy-based HVAC and lighting control installed across all guest rooms, with centralised energy monitoring for engineering staff.",
  },
  {
    slug: "energy-management-hotel-wing",
    title: "Key-card energy management for a new hotel wing",
    category: "hotel-automation",
    categoryLabel: "Hotel Automation",
    location: "Jabi, Abuja",
    description:
      "RFID energy-management system deployed across a newly built wing, integrated with the property's existing management system.",
  },
  {
    slug: "structural-steel-warehouse-frame",
    title: "Structural steel frame for a logistics warehouse",
    category: "fabrication-works",
    categoryLabel: "Fabrication Works",
    location: "Idu Industrial Area, Abuja",
    description:
      "Steel frame fabricated and erected to structural drawing, including roof trusses and equipment mounting points.",
  },
  {
    slug: "security-gates-estate-perimeter",
    title: "Perimeter gates and fencing for a residential estate",
    category: "fabrication-works",
    categoryLabel: "Fabrication Works",
    location: "Life Camp, Abuja",
    description:
      "Custom-fabricated vehicle and pedestrian gates with matching perimeter fencing, fitted with the estate's access control system.",
  },
  {
    slug: "materials-haulage-project-site",
    title: "Coordinated equipment haulage for a multi-phase build",
    category: "logistics",
    categoryLabel: "Logistics",
    location: "Kuje, Abuja",
    description:
      "Procurement sourcing and phased delivery of electrical and solar equipment sequenced against a multi-month installation schedule.",
  },
  {
    slug: "warehousing-import-equipment",
    title: "Short-term warehousing for imported inverter equipment",
    category: "logistics",
    categoryLabel: "Logistics",
    location: "Idu Industrial Area, Abuja",
    description:
      "Storage and inventory tracking for a bulk inverter and battery shipment ahead of staged distribution to five project sites.",
  },
  {
    slug: "technical-due-diligence-duplex",
    title: "Technical due diligence ahead of a property purchase",
    category: "real-estate",
    categoryLabel: "Real Estate Services",
    location: "Katampe Extension, Abuja",
    description:
      "Electrical, ELV and structural condition assessment delivered as a written report ahead of the client's purchase decision.",
  },
  {
    slug: "renovation-management-office-block",
    title: "Renovation project management for an office block",
    category: "real-estate",
    categoryLabel: "Real Estate Services",
    location: "Garki, Abuja",
    description:
      "End-to-end renovation coordination drawing on Temox's own electrical and fabrication teams, delivered against a fixed handover date.",
  },
];

export function getProjectsByCategory(category: ServiceId): Project[] {
  return projects.filter((p) => p.category === category);
}
