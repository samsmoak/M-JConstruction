import type { NavLink, Service, Project, Review, Stat } from "@/types";

export const SITE_CONFIG = {
  name: "M & J Construction",
  tagline: "Crafted to Last. Built to Impress.",
  description:
    "Premium Stucco & EIFS contractors serving Alexandria, Arlington, Fairfax, and the DC Metro Area. Over a decade of excellence in exterior finishing.",
  phone: "(571) 263-7138",
  email: "info@mjconstruction.com",
  address: "Four Mile Rd, Alexandria, VA 22305",
  hours: "Open 24 Hours",
  rating: 5.0,
  reviewCount: 20,
  serviceArea:
    "Alexandria, Arlington, Fairfax, Northern Virginia, DC Metro Area",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES: Service[] = [
  {
    id: "stucco-application",
    title: "Stucco Application",
    description:
      "Expert stucco installation for residential and commercial properties with flawless finishes that stand the test of time.",
    longDescription:
      "Our master craftsmen deliver premium stucco application using time-tested techniques combined with modern materials. From traditional three-coat stucco systems to synthetic finishes, we ensure every surface is meticulously prepared, applied, and finished to perfection. Our stucco installations provide superior weather protection, fire resistance, and lasting curb appeal that elevates any property.",
    icon: "Layers",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  },
  {
    id: "eifs-installation",
    title: "EIFS Installation",
    description:
      "Advanced Exterior Insulation Finishing Systems that boost energy efficiency while delivering stunning architectural aesthetics.",
    longDescription:
      "Our EIFS installations combine cutting-edge insulation technology with beautiful exterior finishes. This multi-layered system provides exceptional thermal performance, reducing energy costs by up to 30%. We handle everything from substrate preparation and insulation board attachment to base coat application and decorative finish texturing, creating seamless, moisture-resistant exteriors that perform for decades.",
    icon: "Shield",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80",
  },
  {
    id: "exterior-repair",
    title: "Exterior Repair & Restoration",
    description:
      "Complete stucco and EIFS repair services that restore damaged surfaces to their original beauty.",
    longDescription:
      "Cracks, water damage, and settling can compromise your exterior's integrity and appearance. Our repair specialists diagnose the root cause of damage and perform targeted restorations — from hairline crack repairs and patch work to full system remediation. We match existing textures and colors seamlessly, ensuring repairs are virtually invisible while preventing future moisture intrusion.",
    icon: "Wrench",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
  },
  {
    id: "commercial-finishing",
    title: "Commercial Finishing",
    description:
      "Large-scale exterior finishing for office buildings, retail spaces, and multi-unit developments.",
    longDescription:
      "We partner with general contractors, architects, and property developers to deliver commercial-grade exterior finishing on schedule and within budget. Our team has the capacity and expertise to handle projects of any scale — from boutique retail facades to multi-story office complexes. We work with project managers to coordinate phased installations, ensuring minimal disruption to ongoing construction timelines.",
    icon: "Building2",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    id: "residential-finishing",
    title: "Residential Finishing",
    description:
      "Transform your home's exterior with custom stucco textures and finishes that reflect your personal style.",
    longDescription:
      "Your home deserves an exterior that's as distinctive as the life lived inside it. We offer a complete range of residential finishing options — from smooth, modern Santa Barbara finishes to rustic dash textures and everything in between. Our color consultation service helps you select the perfect palette, and our skilled applicators deliver flawless results that enhance your home's value and character.",
    icon: "Home",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    id: "custom-textures",
    title: "Custom Textures & Finishes",
    description:
      "Unique decorative textures and specialty finishes that set your property apart from the rest.",
    longDescription:
      "Beyond standard stucco, we create custom architectural elements that add dimension and character to any building. Our artisans craft decorative bands, quoins, keystones, and medallions using lightweight foam molding coated with durable acrylic finishes. From Mediterranean-inspired textures to sleek contemporary surfaces, we bring your architectural vision to life with precision and artistry.",
    icon: "Paintbrush",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "Modern Office Complex",
    category: "commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    description: "Full EIFS installation on a 6-story office building in Arlington, VA.",
  },
  {
    id: "project-2",
    title: "Luxury Residence",
    category: "residential",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description: "Custom smooth stucco finish on a 5,000 sq ft home in Alexandria.",
  },
  {
    id: "project-3",
    title: "Retail Storefront",
    category: "commercial",
    image: "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&q=80",
    description: "Decorative stucco facade for a boutique retail center in Fairfax.",
  },
  {
    id: "project-4",
    title: "Mediterranean Villa",
    category: "stucco",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    description: "Traditional three-coat stucco with custom Mediterranean texture.",
  },
  {
    id: "project-5",
    title: "Townhome Community",
    category: "eifs",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    description: "EIFS exterior on a 24-unit townhome development in Northern Virginia.",
  },
  {
    id: "project-6",
    title: "Historic Restoration",
    category: "stucco",
    image: "https://images.unsplash.com/photo-1448630360428-65456885c650?w=800&q=80",
    description: "Stucco restoration on a century-old building in Old Town Alexandria.",
  },
  {
    id: "project-7",
    title: "Contemporary Home",
    category: "residential",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    description: "Sleek smooth-coat stucco on a modern new-build residence.",
  },
  {
    id: "project-8",
    title: "Corporate Campus",
    category: "eifs",
    image: "https://images.unsplash.com/photo-1554435493-93422e8220c8?w=800&q=80",
    description: "Large-scale EIFS project for a corporate campus in the DC Metro area.",
  },
  {
    id: "project-9",
    title: "Custom Texture Finish",
    category: "stucco",
    image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80",
    description: "Hand-applied skip-trowel texture on a luxury custom home.",
  },
];

export const REVIEWS: Review[] = [
  {
    id: "review-1",
    name: "Francisco Delgado",
    rating: 5,
    text: "I was delighted with the work they did to me and an impeccable cleaning. I was very surprised with their work. They are very good workers.",
    date: "2024-08-15",
    isVerified: true,
  },
  {
    id: "review-2",
    name: "Celina Gaytan",
    rating: 5,
    text: "Highly recommend. They are very professional, quick, and fairly priced. Will continue to give them more work. Excellent.",
    date: "2024-07-22",
    isVerified: true,
  },
  {
    id: "review-3",
    name: "Luis Villatoro",
    rating: 5,
    text: "Very professional in what they do.",
    date: "2024-06-10",
    isVerified: true,
  },
  {
    id: "review-4",
    name: "David Mitchell",
    rating: 5,
    text: "M & J completely transformed the exterior of our office building. The EIFS installation was flawless, and the energy savings have been noticeable from day one. Their crew was respectful, punctual, and incredibly skilled. Couldn't ask for a better experience.",
    date: "2024-09-03",
    isVerified: true,
  },
  {
    id: "review-5",
    name: "Karen Thompson",
    rating: 5,
    text: "We had severe stucco cracking on our home and M & J repaired everything beautifully. You can't even tell where the damage was. They explained the entire process upfront, gave us a fair quote, and finished ahead of schedule. Truly top-notch contractors.",
    date: "2024-10-18",
    isVerified: true,
  },
  {
    id: "review-6",
    name: "Roberto Mendez",
    rating: 5,
    text: "I've hired M & J for three different projects now — my home, my rental property, and my restaurant. Every single time they deliver exceptional quality. Their attention to detail with textures and finishes is unmatched in the DMV area.",
    date: "2024-11-05",
    isVerified: true,
  },
  {
    id: "review-7",
    name: "Sarah & James O'Connor",
    rating: 5,
    text: "From the initial consultation to the final walkthrough, M & J was outstanding. They helped us choose the perfect stucco finish for our new home build and executed it flawlessly. Our neighbors constantly compliment how beautiful our house looks.",
    date: "2025-01-12",
    isVerified: true,
  },
];

export const STATS: Stat[] = [
  { label: "Google Reviews", value: 20, suffix: "+" },
  { label: "Star Rating", value: 5.0, suffix: "★", prefix: "" },
  { label: "Years Experience", value: 10, suffix: "+" },
  { label: "Projects Completed", value: 100, suffix: "+" },
];

export const TRUST_BADGES = [
  "Licensed & Insured",
  "Free Estimates",
  "24/7 Availability",
  "5-Star Rated",
  "Residential & Commercial",
  "Northern Virginia's Best",
  "Quality Guaranteed",
  "Family Owned",
];
