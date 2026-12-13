export const brand = {
  name: "ALLAN PAINTS",
  tagline: "Let's be colourful.",
  phoneDisplay: "+254 706 742 921",
  phoneLink: "+254706742921",
  email: "kalunduallan@gmail.com",
  whatsappNumber: "254706742921",
};

export const services = [
  { slug: "interior-painting", title: "Interior painting", text: "Careful preparation and considered colour for welcoming rooms.", image: "/images/photo 5.jpeg" },
  { slug: "exterior-painting", title: "Exterior painting", text: "A fresh, durable finish for the outside of your property.", image: "/images/photo 1.jpeg" },
  { slug: "residential-painting", title: "Residential painting", text: "Painting and finishing shaped around the way you live.", image: "/images/paint 5.jpeg" },
  { slug: "commercial-painting", title: "Commercial painting", text: "Neat painting services for business and shared spaces.", image: "/images/photo 4.jpeg" },
  { slug: "decorative-finishes", title: "Decorative finishes", text: "Feature walls, thoughtful details and polished interiors.", image: "/images/photo 3.jpeg" },
  { slug: "ceiling-finishing", title: "Ceiling painting & finishing", text: "Clean ceiling lines and finishing that completes a room.", image: "/images/photo 2.jpeg" },
  { slug: "doors-wood-finishing", title: "Doors & wood finishing", text: "Careful finishing for timber doors, frames and details.", image: "/images/paint 3.jpeg" },
];

export const projects = [
  { id: "interior-details", title: "Interior details", category: "Interior", image: "/images/paint 1.jpeg", description: "Interior ceiling and wall finishing, captured on site." },
  { id: "wood-finishing", title: "Wood finishing", category: "Woodwork", image: "/images/paint 3.jpeg", description: "A close look at timber doors and their surrounding finish." },
  { id: "living-space", title: "Living space", category: "Interior", image: "/images/paint 6.jpeg", description: "Wall, ceiling and feature details in an interior space." },
  { id: "exterior-property", title: "Exterior property", category: "Exterior", image: "/images/hero.jpeg", description: "An exterior property view from the supplied project photographs." },
  { id: "gate-finish", title: "Gate finish", category: "Exterior", image: "/images/paint 9.jpeg", description: "Exterior metalwork photographed during a finishing project." },
  { id: "kitchen-space", title: "Kitchen space", category: "Interior", image: "/images/paint 5.jpeg", description: "Interior finishing details in a kitchen setting." },
  { id: "feature-wall", title: "Feature wall", category: "Interior", image: "/images/paint 7.jpeg", description: "Feature wall and surrounding interior finishing details." },
  { id: "room-finish", title: "Room finish", category: "Interior", image: "/images/paint 8.jpeg", description: "An interior in progress, shown as photographed." },
  { id: "entry-woodwork", title: "Entry woodwork", category: "Woodwork", image: "/images/paint 2.jpeg", description: "Door and frame details from the supplied photographs." },
  { id: "ceiling-detail", title: "Ceiling detail", category: "Interior", image: "/images/paint 4.jpeg", description: "Ceiling and wall junction details in an interior." },
];

export const wallMasterGallery = {
  title: "Wall Master",
  description: "A collection of the latest Wall Master project photos and videos.",
  photos: [
    { id: "wall-master-photo-1", title: "Wall Master — Photo 1", image: "/images/photo 1.jpeg", alt: "Exterior wall project with a painter working from scaffolding" },
    { id: "wall-master-photo-2", title: "Wall Master — Photo 2", image: "/images/photo 2.jpeg", alt: "Painter working on an exterior wall from scaffolding" },
    { id: "wall-master-photo-3", title: "Wall Master — Photo 3", image: "/images/photo 3.jpeg", alt: "Close view of exterior wall finishing and window detail" },
    { id: "wall-master-photo-4", title: "Wall Master — Photo 4", image: "/images/photo 4.jpeg", alt: "Exterior building wall and upper-level painting work" },
    { id: "wall-master-photo-5", title: "Wall Master — Photo 5", image: "/images/photo 5.jpeg", alt: "Freshly finished exterior wall with painting supplies on site" },
  ],
  videos: [
    { id: "wall-master-video-1", title: "Wall Master — Video 1", src: "/videos/project 1.mp4", poster: "/images/photo 2.jpeg" },
    { id: "wall-master-video-2", title: "Wall Master — Video 2", src: "/videos/project 2.mp4", poster: "/images/photo 4.jpeg" },
  ],
};

export const videos = [
  {
    id: "us-in-action",
    title: "Us in action",
    src: "/videos/us in action.mp4",
    poster: "/images/paint 1.jpeg",
    description: "On-site painting and finishing footage.",
  },
  {
    id: "project-video",
    title: "Project video",
    src: "/videos/video 1.mp4",
    poster: "/images/paint 7.jpeg",
    description: "More moments from our painting and finishing projects.",
  },
];

export const emailUrl = (subject = "Painting project enquiry") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${brand.email}&su=${encodeURIComponent(subject)}`;

export const whatsappUrl = (message: string) =>
  `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
