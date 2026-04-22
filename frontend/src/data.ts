import type { IconType } from "react-icons";
import { FaTools } from "react-icons/fa";
import { HiBuildingOffice2, HiHomeModern, HiMiniWrenchScrewdriver } from "react-icons/hi2";
import { MdEngineering, MdOutlineDesignServices } from "react-icons/md";

export const heroImages = [
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1599707254554-027aeb4deacd?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80",
];

export const sectionIds = ["about", "services", "projects", "testimonials", "contact"];

export type Service = { title: string; desc: string; icon: IconType };
export const services: Service[] = [
  { title: "Residential Construction", desc: "Premium homes built with durable materials and strict quality control.", icon: HiHomeModern },
  { title: "Commercial Projects", desc: "Efficient office, retail, and mixed-use developments delivered on schedule.", icon: HiBuildingOffice2 },
  { title: "Interior Design", desc: "Human-centric interiors combining functionality, aesthetics, and smart space usage.", icon: MdOutlineDesignServices },
  { title: "Renovation & Remodeling", desc: "Transform aging structures into modern, efficient, and high-value spaces.", icon: HiMiniWrenchScrewdriver },
  { title: "Structural Engineering", desc: "Code-compliant structural systems optimized for safety and longevity.", icon: MdEngineering },
  { title: "Maintenance & Support", desc: "Post-handover support with proactive inspections and preventive maintenance.", icon: FaTools },
];

export type Project = { type: string; name: string; location: string; image: string };
export const projects: Project[] = [
  { type: "Residential", name: "Skyline Residency", location: "Pune, Maharashtra", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80" },
  { type: "Commercial", name: "Vertex Business Park", location: "Bengaluru, Karnataka", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80" },
  { type: "Interior", name: "Luxe Corporate Interiors", location: "Mumbai, Maharashtra", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80" },
  { type: "Residential", name: "Greenfield Villas", location: "Hyderabad, Telangana", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80" },
  { type: "Commercial", name: "Harbor Logistics Hub", location: "Chennai, Tamil Nadu", image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=80" },
  { type: "Interior", name: "Urban Nest Apartments", location: "Noida, Uttar Pradesh", image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1000&q=80" },
];

export const testimonials = [
  { name: "Rahul Mehta", text: "BuildCraft handled our commercial project with exceptional planning and transparency. Every milestone was delivered on time.", rating: 5 },
  { name: "Priya Nair", text: "From design to finishing, their residential team maintained premium quality standards throughout construction.", rating: 5 },
  { name: "Amit Verma", text: "Their engineers and site managers were highly professional. Communication was clear and proactive at every phase.", rating: 4 },
];
