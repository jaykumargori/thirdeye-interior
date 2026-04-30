import {
  BadgeIndianRupee,
  Building2,
  ChefHat,
  Gem,
  Home,
  LampDesk,
  PenTool,
  Sofa,
  Sparkles,
  View
} from "lucide-react";

export const heroImage =
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85";

export const services = [
  {
    icon: Home,
    title: "Residential Interior Design",
    text: "Layered homes with functional planning, bespoke storage, tactile materials, and quiet luxury."
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    text: "Brand-led offices, studios, boutiques, and hospitality spaces designed for flow and recall."
  },
  {
    icon: ChefHat,
    title: "Modular Kitchen",
    text: "Durable kitchens with Indian cooking ergonomics, premium hardware, and refined finishes."
  },
  {
    icon: Sofa,
    title: "Furniture & Decor",
    text: "Custom furniture, lighting, rugs, art, and styling that make rooms feel complete."
  },
  {
    icon: View,
    title: "3D Visualization",
    text: "Photoreal walkthroughs and material boards that let you approve the vision before execution."
  }
];

export const roomJourney = [
  {
    name: "Hall",
    title: "The first impression becomes cinematic.",
    label: "Social energy / layered lighting / statement wall",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=85",
    prompt: "AI reads daylight, family rituals, storage pressure and hosting patterns.",
    specs: ["Layered illumination", "Warm minimal Indian character", "Adaptive seating"]
  },
  {
    name: "Kitchen",
    title: "The kitchen becomes a precise command centre.",
    label: "Indian cooking flow / durable finishes / smart storage",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1500&q=85",
    prompt: "Workflow heatmap balances prep, cooking, cleaning, pantry and appliance zones.",
    specs: ["Quartz + anti-fingerprint shutters", "Task light mapping", "Ventilation first"]
  },
  {
    name: "Bedroom",
    title: "The private suite shifts into recovery mode.",
    label: "Sleep-first lighting / acoustic softness / calm materiality",
    image: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1500&q=85",
    prompt: "Mood intelligence tunes color temperature, texture and circulation for rest.",
    specs: ["Quiet luxury palette", "Wardrobe intelligence", "Low-glare ambience"]
  },
  {
    name: "Work",
    title: "The office adapts to focus, calls and creation.",
    label: "Acoustic planning / brand memory / high-performance layout",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1500&q=85",
    prompt: "Behavior data creates zones for collaboration, deep work and client moments.",
    specs: ["Acoustic comfort", "Modular furniture", "Camera-ready lighting"]
  }
];

export const projects = [
  {
    slug: "jaipur-luxe-villa",
    title: "Jaipur Luxe Villa",
    category: "Luxury",
    type: "Home",
    location: "Jaipur",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
    ],
    materials: ["Italian marble", "Teak veneer", "Brushed brass", "Handwoven textiles"],
    testimonial: "ThirdEye turned our family home into a calm, luxurious retreat without losing warmth."
  },
  {
    slug: "mumbai-work-studio",
    title: "Mumbai Work Studio",
    category: "Office",
    type: "Office",
    location: "Mumbai",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=1200&q=80"
    ],
    materials: ["Acoustic panels", "Oak laminate", "Metal mesh", "Warm task lighting"],
    testimonial: "The studio now feels premium to clients and remarkably efficient for the team."
  },
  {
    slug: "pune-modular-kitchen",
    title: "Pune Modular Kitchen",
    category: "Kitchen",
    type: "Kitchen",
    location: "Pune",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=80"
    ],
    materials: ["Quartz counters", "Acrylic shutters", "Hettich hardware", "Copper handles"],
    testimonial: "Every inch is useful, easy to clean, and still looks like a magazine kitchen."
  },
  {
    slug: "delhi-apartment-reset",
    title: "Delhi Apartment Reset",
    category: "Home",
    type: "Home",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80"
    ],
    materials: ["Limewash walls", "Cane panels", "Fluted glass", "Natural stone"],
    testimonial: "They made our apartment feel larger, brighter, and deeply personal."
  }
];

export const advantages = [
  { icon: Sparkles, title: "Innovative design thinking", text: "A strategic Third Eye view turns constraints into signature details." },
  { icon: PenTool, title: "End-to-end execution", text: "Design, procurement, site coordination, and styling are handled under one roof." },
  { icon: BadgeIndianRupee, title: "Budget-friendly luxury", text: "Premium expression through smart material choices and transparent planning." },
  { icon: Gem, title: "Detail obsessed", text: "Joinery lines, lighting temperature, hardware, and finishes are reviewed with care." }
];

export const blogs = [
  {
    title: "Interior Trends Indian Homes Are Choosing in 2026",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80",
    tag: "Trends"
  },
  {
    title: "How to Build Luxury on a Realistic Apartment Budget",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=900&q=80",
    tag: "Budget"
  },
  {
    title: "Modular Kitchen Planning for Indian Cooking Habits",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80",
    tag: "Kitchen"
  }
];
