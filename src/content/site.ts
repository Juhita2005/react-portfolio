// Centralized site content — edit text, links, and items here.
import heroImg from "@/assets/hero.jpg";
import portraitImg from "@/assets/portrait.jpg";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

export type Work = {
  title: string;
  meta: string;
  year: string;
  image: string;
  span: string;
  aspect: string;
  badge?: string;
  videoEmbed: string;
  externalUrl: string;
};

export type Experience = {
  period: string;
  role: string;
  org: string;
  active?: boolean;
};

export type Education = {
  label: string;
  degree: string;
  org: string;
  period: string;
};

export type Certification = {
  kind: string;
  title: string;
  cta: string;
  url: string;
};

export type Social = { label: string; url: string };

export const site = {
  name: "Elias Thorne",
  shortName: "Thorne.",
  title: "Director of Photography",
  volume: "Volume 04 / 2024",
  location: "London, UK — working globally",
  email: "hi@eliasthorne.film",
  studio: "Elias Thorne Studios / London / UK",
  cvUrl: "#",
  reelUrl: "https://vimeo.com/",
  reelRuntime: "2:45",
  latestProject: { name: "The Silent Valley", year: "2024" },

  hero: {
    image: heroImg,
    // Optional looping background video URL (mp4/webm). Leave empty to use image.
    // For preview, this points to a sample MP4 so the hero will render a looping video.
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },

  about: {
    portrait: portraitImg,
    label: "Manifesto",
    headline: "Translating human silence into light and shadow.",
    body: "Based in London, working globally. My approach to cinematography is rooted in naturalism and psychological tension. I believe the frame should feel like a memory — soft around the edges but sharp at its emotional core.",
  },

  works: [
    {
      title: "Nocturnal Rhythms",
      meta: "Feature Film / Dir. Clara Wei",
      year: "'23",
      image: work1,
      span: "lg:col-span-8",
      aspect: "aspect-[16/9]",
      badge: "Vimeo Staff Pick",
      videoEmbed: "https://player.vimeo.com/video/76979871",
      externalUrl: "https://vimeo.com/",
    },
    {
      title: "Dust & Bone",
      meta: "Short Film / 35mm",
      year: "'22",
      image: work2,
      span: "lg:col-span-4 lg:mt-24",
      aspect: "aspect-[4/5]",
      videoEmbed: "https://www.youtube.com/embed/aqz-KE-bpKQ",
      externalUrl: "https://youtube.com/",
    },
    {
      title: "The Weaver's Tale",
      meta: "Documentary / ARRI Alexa Mini",
      year: "'22",
      image: work3,
      span: "lg:col-span-5",
      aspect: "aspect-[4/3]",
      videoEmbed: "https://player.vimeo.com/video/76979871",
      externalUrl: "https://vimeo.com/",
    },
    {
      title: "Static Motion",
      meta: "Commercial / Brand Film",
      year: "'21",
      image: work4,
      span: "lg:col-span-7 lg:-mt-20",
      aspect: "aspect-[21/9]",
      videoEmbed: "https://www.youtube.com/embed/aqz-KE-bpKQ",
      externalUrl: "https://youtube.com/",
    },
  ] satisfies Work[],

  experience: [
    {
      period: "2021 — Present",
      role: "Freelance Cinematographer",
      org: "Global Representation / LUX Artists",
      active: true,
    },
    {
      period: "2018 — 2021",
      role: "Camera Operator",
      org: "Panavision Productions / UK",
    },
    {
      period: "2015 — 2018",
      role: "Assistant Camera",
      org: "Independent Productions / Europe",
    },
  ] satisfies Experience[],

  education: [
    {
      label: "Education",
      degree: "MA in Cinematography",
      org: "National Film and Television School",
      period: "2015",
    },
    {
      label: "Education",
      degree: "BA in Film Production",
      org: "University of the Arts London",
      period: "2013",
    },
  ] satisfies Education[],

  certifications: [
    {
      kind: "Certification",
      title: "ARRI Certified Advanced Camera Systems",
      cta: "View Certificate",
      url: "#",
    },
    {
      kind: "Certification",
      title: "BSC Emerging Cinematographer 2023",
      cta: "View Mention",
      url: "#",
    },
    {
      kind: "Accreditation",
      title: "DaVinci Resolve Colorist Professional",
      cta: "Verify Identity",
      url: "#",
    },
  ] satisfies Certification[],

  gallery: [gallery1, gallery2, gallery3, gallery4],

  socials: [
    { label: "Instagram", url: "https://instagram.com/" },
    { label: "Vimeo", url: "https://vimeo.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/" },
  ] satisfies Social[],

  sections: [
    { id: "works", num: "01", label: "Works" },
    { id: "about", num: "02", label: "About" },
    { id: "timeline", num: "03", label: "Career" },
    { id: "contact", num: "04", label: "Contact" },
  ],
};
