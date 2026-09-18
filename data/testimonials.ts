export interface Testimonial {
  quote: string;
  role: string;
  context: string;
}

// Sample/placeholder testimonials — swap in direct client quotes when available.
export const testimonials: Testimonial[] = [
  {
    quote:
      "They rewired our office across three floors without shutting the building down for more than a few hours at a time. That planning made the difference.",
    role: "Facilities Manager",
    context: "Commercial office client, Abuja",
  },
  {
    quote:
      "The solar system was sized properly the first time. No undersizing, no coming back a month later to add panels we should have had from day one.",
    role: "Property Owner",
    context: "Residential solar client, Guzape",
  },
  {
    quote:
      "Having one team handle CCTV, access control and the cabling meant we weren't stuck coordinating between three different contractors.",
    role: "Operations Lead",
    context: "Warehouse & logistics client, Idu",
  },
];
