export type ServiceId =
  | "electrical-installation"
  | "solar-energy-inverters"
  | "elv-security-systems"
  | "hotel-automation"
  | "fabrication-works"
  | "logistics"
  | "real-estate";

export interface Service {
  slug: ServiceId;
  icon: ServiceId;
  name: string;
  shortDesc: string;
  heroLine: string;
  overview: string[];
  features: string[];
  process: { title: string; description: string }[];
  whyChoose: string[];
}

export const services: Service[] = [
  {
    slug: "electrical-installation",
    icon: "electrical-installation",
    name: "Electrical Installation & Wiring",
    shortDesc:
      "Panel boards, wiring, and power distribution for residential, commercial and industrial sites.",
    heroLine:
      "Power infrastructure engineered and installed to hold up under daily use.",
    overview: [
      "Temox designs and installs the electrical backbone of a building — from the incoming supply and distribution boards down to the last switch and socket. Our teams work to national wiring standards on new builds, renovations, and live upgrades where power cannot be interrupted for long.",
      "We size cable and protection devices for the actual load a building will carry, not just the load on paper, which is why our installations are built to take on generators, inverters and solar without being rewired later.",
    ],
    features: [
      "Load assessment and electrical design/drawings",
      "Distribution boards, panel installation and cable containment",
      "Wiring for residential, commercial and industrial buildings",
      "Earthing, bonding and lightning/surge protection",
      "Generator changeover and automatic transfer switch (ATS) wiring",
      "Fault-finding, rewiring and compliance upgrades on existing buildings",
    ],
    process: [
      {
        title: "Site assessment",
        description:
          "We walk the site, review drawings or take our own measurements, and confirm the connected load the installation needs to carry.",
      },
      {
        title: "Design & quotation",
        description:
          "A cable and panel schedule is drawn up against the load, with a itemised quote so there are no surprise variations later.",
      },
      {
        title: "Installation",
        description:
          "Containment, cabling, panels and accessories are installed in phases that keep the site safe and, where needed, keep existing power live.",
      },
      {
        title: "Testing & handover",
        description:
          "Every circuit is tested and certified before handover, with as-built drawings and a panel schedule left with the client.",
      },
    ],
    whyChoose: [
      "Licensed electricians who size installations for real, growing loads",
      "Installations built to integrate cleanly with solar and generator backup",
      "Testing and certification documented at handover, not left informal",
      "One team for design, supply and installation — a single point of accountability",
    ],
  },
  {
    slug: "solar-energy-inverters",
    icon: "solar-energy-inverters",
    name: "Solar Energy & Inverter Systems",
    shortDesc:
      "Solar panels, inverters and battery banks sized to actually carry your load.",
    heroLine:
      "Solar and inverter systems sized for the load you have, not the one you assumed.",
    overview: [
      "Grid power in most of Nigeria is not something to build a business around. Temox designs solar and inverter systems — hybrid, grid-tied or fully off-grid — that are sized against a real energy audit of the building, so the system covers the load it was sold to cover.",
      "We handle the full scope: panel and inverter selection, battery bank sizing, mounting, wiring, and the changeover work that lets solar sit alongside grid and generator supply without conflict.",
    ],
    features: [
      "Energy audit and load-based system sizing",
      "Hybrid, off-grid and grid-tied solar installations",
      "Inverter and battery bank supply, installation and configuration",
      "Panel mounting — rooftop, ground-mount and carport structures",
      "Integration with existing generator and grid supply",
      "Remote monitoring setup and scheduled maintenance plans",
    ],
    process: [
      {
        title: "Energy audit",
        description:
          "We measure actual consumption and peak demand, not just nameplate ratings, to size a system that won't be undersized in month three.",
      },
      {
        title: "System design",
        description:
          "Panel count, inverter capacity and battery bank are proposed with the trade-offs explained — runtime, backup hours, and budget.",
      },
      {
        title: "Installation",
        description:
          "Mounting, wiring and commissioning are carried out by our technicians, with the system tested under real load before handover.",
      },
      {
        title: "Monitoring & maintenance",
        description:
          "Where requested, we set up remote monitoring and schedule periodic checks so performance is tracked, not just installed and forgotten.",
      },
    ],
    whyChoose: [
      "Systems sized from measured load data, not assumptions",
      "Certified technicians for both the electrical and solar-specific work",
      "Clean integration with grid and generator supply already on site",
      "Maintenance plans available after installation, not just a one-off job",
    ],
  },
  {
    slug: "elv-security-systems",
    icon: "elv-security-systems",
    name: "ELV & Security Systems",
    shortDesc:
      "CCTV, access control, fire alarm, structured cabling, intercom and BMS in one integrated build.",
    heroLine:
      "CCTV, access control, fire alarm and structured cabling, designed as one system.",
    overview: [
      "Extra-low voltage systems are easiest to get wrong when they're installed as separate, disconnected jobs. Temox designs and installs CCTV, access control, fire alarm, structured cabling, intercom and building management systems (BMS) as one coordinated system, sharing containment and a common control room where it makes sense.",
      "The result is a security and monitoring setup that a facilities team can actually operate day to day — clearly labelled cabling, a single point to check camera and access logs, and alarm points tested and documented at handover.",
    ],
    features: [
      "CCTV design, supply and installation — analogue and IP systems",
      "Access control: card, biometric and app-based entry systems",
      "Fire alarm detection, panels and monitored zones",
      "Structured cabling for data, voice and building networks",
      "Intercom and visitor management systems",
      "Building Management System (BMS) integration",
    ],
    process: [
      {
        title: "Risk & coverage survey",
        description:
          "We walk the site to map entry points, blind spots and cabling routes before proposing camera, sensor and access-point placement.",
      },
      {
        title: "System design",
        description:
          "A single drawing set covers CCTV, access control, fire alarm and cabling together, so containment and control-room space are planned once.",
      },
      {
        title: "Installation & integration",
        description:
          "Devices, panels and cabling are installed and integrated onto shared infrastructure, reducing conflicting equipment and cable runs.",
      },
      {
        title: "Commissioning & handover",
        description:
          "Every camera, door and alarm zone is tested, logged and demonstrated to the facilities team before sign-off.",
      },
    ],
    whyChoose: [
      "One team designs CCTV, access control, fire alarm and cabling together",
      "Systems documented and labelled for a facilities team to operate directly",
      "Scalable design — add cameras or doors later without re-cabling the site",
      "Ongoing support and maintenance contracts available",
    ],
  },
  {
    slug: "hotel-automation",
    icon: "hotel-automation",
    name: "Hotel Automation",
    shortDesc:
      "Smart-room controls, HVAC and energy management built for hospitality operations.",
    heroLine:
      "Smart rooms and HVAC control that lower running cost without adding staff workload.",
    overview: [
      "In a hotel, energy cost is largely a function of rooms left running HVAC and lighting with no one in them. Temox installs smart-room systems — occupancy-based HVAC and lighting control, key-card energy management, and centralised monitoring — built for hospitality operations, not adapted from a generic home-automation kit.",
      "We work with operations teams to configure systems around how the property actually runs, so front desk and engineering can manage rooms centrally without the automation getting in guests' way.",
    ],
    features: [
      "Occupancy-based HVAC and lighting control per room",
      "Key-card / RFID energy management systems",
      "Centralised monitoring and control for engineering and front desk",
      "Guest-room automation: curtains, scene lighting and climate presets",
      "Integration with existing property management systems (PMS)",
      "Energy consumption reporting by room and by floor",
    ],
    process: [
      {
        title: "Property assessment",
        description:
          "We review room count, existing HVAC/electrical infrastructure and how operations currently manage energy use.",
      },
      {
        title: "System design",
        description:
          "A room-by-room automation plan is proposed, scoped to fit the property's budget and phased where a full rollout isn't practical at once.",
      },
      {
        title: "Installation",
        description:
          "Work is scheduled around occupancy to minimise room downtime, with pilot rooms commissioned before a full-floor rollout.",
      },
      {
        title: "Staff handover & training",
        description:
          "Engineering and front-desk teams are walked through the control dashboard and override procedures before we leave site.",
      },
    ],
    whyChoose: [
      "Systems configured around hotel operations, not generic smart-home kits",
      "Phased rollout options so a property doesn't need to close rooms all at once",
      "Reporting that shows the energy savings, room by room",
      "Staff training included, not left as a manual on a shelf",
    ],
  },
  {
    slug: "fabrication-works",
    icon: "fabrication-works",
    name: "Fabrication Works",
    shortDesc:
      "Structural steel, gates, racking and custom metalwork, built to drawing.",
    heroLine:
      "Structural steel and custom metalwork, fabricated to drawing and load spec.",
    overview: [
      "Temox's fabrication shop produces structural steelwork, security gates, racking, cable trays, equipment stands and custom metal fittings for sites we build on and for direct client orders. Work is produced to drawing, with the welding and finishing quality checked before anything ships to site.",
      "Because fabrication sits alongside our installation divisions, brackets, trays and stands for an electrical or solar job can be made in-house to the exact spec the installation needs, rather than sourced generically.",
    ],
    features: [
      "Structural steel fabrication and erection",
      "Security gates, grills and perimeter fencing",
      "Cable trays, equipment racks and solar mounting structures",
      "Custom brackets, stands and metal fittings to drawing",
      "Welding, cutting and metal finishing (painting/galvanising coordination)",
      "On-site installation and fitting of fabricated works",
    ],
    process: [
      {
        title: "Drawing & specification",
        description:
          "We work from client drawings or produce our own to agreed dimensions, load and finish before any cutting starts.",
      },
      {
        title: "Shop fabrication",
        description:
          "Cutting, welding and assembly are carried out in the shop with checks at each stage, not only at final inspection.",
      },
      {
        title: "Quality check",
        description:
          "Welds, dimensions and finish are checked against the drawing before the piece is approved for delivery.",
      },
      {
        title: "Delivery & installation",
        description:
          "Fabricated work is delivered and, where contracted, installed and fitted on site by our own team.",
      },
    ],
    whyChoose: [
      "In-house fabrication means custom fittings for our own installation jobs",
      "Work produced and checked against drawing, not by eye",
      "Structural, security and mounting fabrication under one shop",
      "Delivery and on-site fitting handled by the same team",
    ],
  },
  {
    slug: "logistics",
    icon: "logistics",
    name: "Logistics",
    shortDesc:
      "Procurement, haulage and site delivery for equipment and project materials.",
    heroLine:
      "Getting equipment and materials to site, on schedule, without becoming your project's bottleneck.",
    overview: [
      "A project delay is very often a logistics problem wearing a different name. Temox handles procurement sourcing, haulage and site delivery for equipment and materials — both for our own installation projects and as a standalone service for clients who need reliable movement of goods around Abuja and beyond.",
      "Because we also run engineering projects ourselves, our logistics planning accounts for how construction and installation sites actually receive goods — access, offloading, and sequencing deliveries against the work plan.",
    ],
    features: [
      "Procurement sourcing and supplier coordination",
      "Haulage and transportation of equipment and bulk materials",
      "Site delivery scheduling sequenced to the project timeline",
      "Warehousing and short-term storage",
      "Import coordination and customs support for equipment orders",
      "Fleet and driver management for recurring delivery contracts",
    ],
    process: [
      {
        title: "Scope & schedule",
        description:
          "We confirm what needs to move, from where, and against what project or delivery deadline.",
      },
      {
        title: "Sourcing & routing",
        description:
          "Where procurement is part of the scope, suppliers are sourced and routing planned around access and offload constraints at the destination.",
      },
      {
        title: "Transport & tracking",
        description:
          "Goods are moved with delivery status tracked, so a project team knows where materials are, not just when they left.",
      },
      {
        title: "Delivery & confirmation",
        description:
          "Deliveries are confirmed against the manifest on arrival, with documentation left for the client's records.",
      },
    ],
    whyChoose: [
      "Delivery planning informed by running our own installation projects",
      "Single point of contact for sourcing, haulage and site delivery",
      "Scheduling built around project sequencing, not generic dispatch",
      "Storage available for materials arriving ahead of an installation phase",
    ],
  },
  {
    slug: "real-estate",
    icon: "real-estate",
    name: "Real Estate Services",
    shortDesc:
      "Property development, sales and technical due diligence across Abuja.",
    heroLine:
      "Property services backed by an engineering team that can actually assess a building.",
    overview: [
      "Temox's real estate division handles property sales, letting and development advisory across Abuja, with one advantage most agencies don't have: an in-house engineering team that can inspect a property's electrical, mechanical and structural condition before a client commits.",
      "Whether the brief is finding a property, managing a development, or getting an honest technical opinion on a building before purchase, our real estate team works alongside our engineering divisions rather than around them.",
    ],
    features: [
      "Residential and commercial property sales and letting",
      "Development advisory and project management for new builds",
      "Technical due diligence — electrical, ELV and structural condition checks",
      "Property management for landlords and facility owners",
      "Renovation and retrofit coordination using our own trade divisions",
      "Site sourcing and land documentation support",
    ],
    process: [
      {
        title: "Brief & requirements",
        description:
          "We confirm what the client needs — a property to buy or let, a development to manage, or a technical opinion on a specific building.",
      },
      {
        title: "Search or assessment",
        description:
          "Properties are shortlisted, or an existing building is inspected by our engineering team against the client's checklist.",
      },
      {
        title: "Advisory report",
        description:
          "Findings and recommendations — commercial or technical — are put in writing before any commitment is made.",
      },
      {
        title: "Transaction or project support",
        description:
          "We support through to closing, or into project management if the brief moves into development or renovation.",
      },
    ],
    whyChoose: [
      "Technical due diligence from an actual engineering team, not a checklist",
      "Renovation and retrofit work can draw directly on our own trade divisions",
      "Development advisory grounded in project management experience",
      "One company for the property decision and the technical work that follows it",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
