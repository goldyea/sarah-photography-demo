export type GalleryItem = {
  id: number;
  fig: string;
  tone: string;
  label: string;
  kind: string;
  ar: string;
  src?: string;
};

export type Package = {
  name: string;
  price: string;
  duration: string;
  photos: string;
  features: string[];
  note: string;
  popular: boolean;
};

export type Testimonial = { quote: string; name: string; type: string };
export type FAQItem = { q: string; a: string };
export type ProcessStep = { step: string; title: string; desc: string };

export const SITE = {
  name: "Sarah Kove",
  tagline: "Real families, no fake smiles.",
  specialty: "Family · Newborn · Maternity",
  location: "Austin, TX",
  email: "hello@sarahkove.com",
  instagram: "@sarahkove",
  phone: "(512) 000-0000",
  heroSub:
    "I photograph families the way they actually are — messy hair, wiggly toddlers, and all the in-between moments that matter most. Based in Austin, TX.",
  pullQuote: "Your kids won't sit still. <em>That's the whole point.</em>",
  heroImage:
    "https://images.unsplash.com/photo-1742522211724-3425d697bbf0?auto=format&fit=crop&q=80&w=1800",
};

export const GALLERY: GalleryItem[] = [
  { id: 1, fig: "01", tone: "tone-warm", label: "Family · golden hour park", kind: "OUTDOOR", ar: "ar-4x5",
    src: "https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&q=80&w=1000" },
  { id: 2, fig: "02", tone: "tone-clay", label: "Newborn · studio", kind: "STUDIO", ar: "ar-3x4",
    src: "https://images.unsplash.com/photo-1617331140180-e8262094733a?auto=format&fit=crop&q=80&w=1000" },
  { id: 3, fig: "03", tone: "tone-sand", label: "Family · backyard chaos", kind: "LIFESTYLE", ar: "ar-1x1",
    src: "https://images.unsplash.com/photo-1667662200250-a10df4b5eab0?auto=format&fit=crop&q=80&w=1000" },
  { id: 4, fig: "04", tone: "tone-stone", label: "Maternity · in-home", kind: "PORTRAIT", ar: "ar-3x4",
    src: "https://images.unsplash.com/photo-1529518152792-d08317b26e22?auto=format&fit=crop&q=80&w=1000" },
  { id: 5, fig: "05", tone: "tone-olive", label: "Newborn · tiny details", kind: "MACRO", ar: "ar-4x5",
    src: "https://images.unsplash.com/photo-1656177999031-0d3e8e62317a?auto=format&fit=crop&q=80&w=1000" },
  { id: 6, fig: "06", tone: "tone-paper", label: "Family · kitchen morning", kind: "LIFESTYLE", ar: "ar-3x2",
    src: "https://images.unsplash.com/photo-1611024847487-e26177381a3f?auto=format&fit=crop&q=80&w=1200" },
  { id: 7, fig: "07", tone: "tone-warm", label: "Maternity · outdoors", kind: "PORTRAIT", ar: "ar-2x3",
    src: "https://images.unsplash.com/photo-1581952975975-08cd95a728d4?auto=format&fit=crop&q=80&w=1000" },
  { id: 8, fig: "08", tone: "tone-clay", label: "Family · holiday minis", kind: "SEASONAL", ar: "ar-4x5",
    src: "https://images.unsplash.com/photo-1605713288610-00c1c630ca1e?auto=format&fit=crop&q=80&w=1000" },
  { id: 9, fig: "09", tone: "tone-sand", label: "Newborn · sibling love", kind: "STUDIO", ar: "ar-4x3",
    src: "https://images.unsplash.com/photo-1738747728505-a8195c6837bb?auto=format&fit=crop&q=80&w=1200" },
  { id: 10, fig: "10", tone: "tone-stone", label: "Family · couch snuggles", kind: "LIFESTYLE", ar: "ar-3x4",
    src: "https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&q=80&w=1000&sat=-15" },
  { id: 11, fig: "11", tone: "tone-olive", label: "Family · sunset field", kind: "OUTDOOR", ar: "ar-3x2",
    src: "https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?auto=format&fit=crop&q=80&w=1400" },
  { id: 12, fig: "12", tone: "tone-warm", label: "Newborn · fresh 48", kind: "HOSPITAL", ar: "ar-4x5",
    src: "https://images.unsplash.com/photo-1617331140180-e8262094733a?auto=format&fit=crop&q=80&w=1000&sat=-20" },
];

export const ABOUT = {
  headline: "Hi, I'm Sarah.",
  body: [
    "I'm a family photographer based in Austin, Texas — which really just means I spend my days chasing light, wrangling toddlers, and convincing babies to stay awake for just five more minutes.",
    "I've been doing this since 2019, and before that I worked in graphic design. That background shows up in how I frame and compose, but honestly? Most of my best shots happen when everyone stops trying and just starts playing.",
    "When I'm not shooting, I'm chasing my own two kids around Zilker Park, reorganizing my Lightroom catalog, or Googling 'how to photograph a one-year-old who refuses to look at the camera.' (Spoiler: you don't. You let them run.)",
  ],
  phTone: "tone-warm",
  phLabel: "Portrait · Sarah with camera",
  image:
    "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=1200",
};

export const PROCESS: ProcessStep[] = [
  { step: "01", title: "Inquire", desc: "Fill out the contact form. I'll reply within 24 hours with my availability and we'll pick a date that works." },
  { step: "02", title: "Plan", desc: "We'll hop on a quick call or text thread to talk location, what to wear, and what matters most to you. I'll send a prep guide with all the details." },
  { step: "03", title: "Shoot day", desc: "Show up, be yourselves, and let me handle the rest. I'll guide you through everything — you just focus on your people." },
  { step: "04", title: "Gallery delivered", desc: "Your edited photos are ready in 2–3 weeks. You'll get a private online gallery to download, share, and print however you want." },
];

export const PACKAGES: Package[] = [
  {
    name: "Peek",
    price: "$275",
    duration: "30 min",
    photos: "15+ edited images",
    features: ["1 location", "Perfect for minis & milestones", "Online gallery", "Full print release"],
    note: "Great for holiday cards & quick updates",
    popular: false,
  },
  {
    name: "Sunday Session",
    price: "$475",
    duration: "60 min",
    photos: "40+ edited images",
    features: ["1–2 locations", "Outfit changes welcome", "Online gallery", "Full print release", "Styling guide"],
    note: "Most families choose this one",
    popular: true,
  },
  {
    name: "Legacy",
    price: "$750",
    duration: "2 hours",
    photos: "80+ edited images",
    features: ["Multiple locations or in-home", "Unlimited outfit changes", "Online gallery", "Full print release", "Styling guide", "10 premium prints (5×7)"],
    note: "Perfect for newborns, extended family, or milestone events",
    popular: false,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  { quote: "Sarah made our family session feel like a normal Saturday morning — no stress, no forcing smiles. My kids actually had fun, and the photos are perfect.", name: "Jessica M.", type: "Family Session" },
  { quote: "I was so nervous about newborn photos, but Sarah was incredibly calm and patient. My daughter slept through the whole thing and we got the most beautiful images.", name: "Amanda R.", type: "Newborn Session" },
  { quote: "We did a maternity shoot and then brought Sarah back for our son's newborn session. She's the only photographer we trust with our family.", name: "Emily & David K.", type: "Maternity + Newborn" },
];

export const SESSION_TYPES = ["Family", "Newborn", "Maternity", "Mini Session", "Other"];

export const FAQ: FAQItem[] = [
  { q: "How far in advance should I book?", a: "For newborns, reach out during your second trimester so we can get you on the calendar. For family sessions, 3–4 weeks ahead is ideal, but I can sometimes squeeze you in sooner for minis." },
  { q: "Do you travel for sessions?", a: "Yes! I'm based in Austin but I travel all over central Texas. Within 30 miles is included; beyond that there's a small travel fee. I've also done destination sessions for families on vacation — just ask." },
  { q: "What should we wear?", a: "I send a detailed styling guide after you book, but the short version: coordinate (don't match), stick to neutrals or soft colors, and add texture with layers. Avoid logos and busy patterns." },
  { q: "How many photos will we get?", a: "It depends on your package — Peek sessions get 15+, Sunday Sessions get 40+, and Legacy sessions get 80+. Every single image is hand-edited. I don't deliver unedited photos." },
  { q: "What if my kids won't cooperate?", a: "That's my job, not yours. I have two kids of my own — I know how to work with wiggles, tears, and toddlers who'd rather chase birds. The best photos happen when kids are just being themselves anyway." },
];
