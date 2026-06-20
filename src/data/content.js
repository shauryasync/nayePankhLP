export const navLinks = [
  { label: "Mission", href: "#mission" },
  { label: "Programs", href: "#programs" },
  { label: "Impact", href: "#impact" },
  { label: "Gallery", href: "#gallery" },
];

import { BookOpen, HeartPulse, UtensilsCrossed, Sparkles } from "lucide-react";

export const programs = [
  {
    icon: BookOpen,
    title: "Education Support",
    description:
      "Providing learning resources, mentorship, and educational support to help children continue their studies.",
    accent: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: HeartPulse,
    title: "Health Awareness",
    description:
      "Organizing health camps and awareness sessions to promote physical and mental well-being.",
    accent: "bg-sky-100 text-sky-700",
  },
  {
    icon: UtensilsCrossed,
    title: "Food Distribution",
    description:
      "Ensuring nutritious meals and essential food supplies reach families facing hardship.",
    accent: "bg-amber-100 text-amber-700",
  },
  {
    icon: Sparkles,
    title: "Cleanliness Drives",
    description:
      "Leading community clean-up initiatives and promoting hygiene for healthier environments.",
    accent: "bg-rose-100 text-rose-700",
  },
];

export const testimonials = [
  {
    quote:
      "Volunteering with NayePankh showed me how small efforts can make a meaningful difference in someone's life.",
    name: "Shaurya",
    role: "Volunteer",
  },
  {
    quote:
      "The educational support program helped me continue my studies with confidence and hope.",
    name: "Aryan",
    role: "Student",
  },
  {
    quote:
      "The cleanliness drives brought our community together and inspired lasting change.",
    name: "Isa",
    role: "Volunteer",
  },
];

import educationImg from "../assets/gallery/education.jpg";
import healthImg from "../assets/gallery/health.jpg";
import foodImg from "../assets/gallery/food.jpg";
import cleanlinessImg from "../assets/gallery/cleanliness.jpg";

export const galleryImages = [
  {
    src: educationImg,
    alt: "Children participating in a learning session",
  },
  {
    src: healthImg,
    alt: "Community health awareness program",
  },
  {
    src: foodImg,
    alt: "Volunteers distributing food supplies",
  },
  {
    src: cleanlinessImg,
    alt: "Community cleanliness drive",
  },
];
