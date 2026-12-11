export const site = {
  name: "Daniel Doan",
  title: "Daniel Doan — Product Design Manager & Growth PM",
  description:
    "12+ years leading product design and growth. Grew D1 adoption from 5% to 43.4% and cut design handoff errors by 70%. Based in Ho Chi Minh City.",
  email: "vn.duongdoan@gmail.com",
  linkedin: "https://www.linkedin.com/in/daniel-doan/",
  behance: "https://www.behance.net/duongdoan",
  resume: "/Daniel-Doan-Resume.pdf",
};

/** Images are still served from the old UXfolio site. Download them into /public before cancelling UXfolio. */
export const UX = "https://uxfolio-prod.s3.us-east-1.amazonaws.com";

export type ThumbLayer = { src: string; left: string; top: string; width: string; alt?: string };

/** Card thumbnails, rebuilt from the layered layout on the old site (positions in % of a square field). */
export const thumbs: Record<string, ThumbLayer[]> = {
  "adoption-gap": [
    { src: `${UX}/png/7EGS1DeAkZkpbOAl.CroppedThumbnailImage`, left: "9.2%", top: "21.8%", width: "66.3%", alt: "Macaw on desktop" },
    { src: `${UX}/png/vPzAufjfnujI0njj.CroppedThumbnailImage`, left: "55.4%", top: "54.5%", width: "36.8%" },
  ],
  "daily-planner": [
    { src: `${UX}/png/Rx0cNnWljPyFbWIu.CroppedThumbnailImage`, left: "14.8%", top: "28.1%", width: "65.4%", alt: "Macaw daily planner on desktop" },
    { src: `${UX}/png/6FKurc0D0Puj6EwL.CroppedThumbnailImage`, left: "66.1%", top: "36.8%", width: "18.6%" },
  ],
  activation: [
    { src: `${UX}/png/eVF8uPnh51u2vfO7.CroppedThumbnailImage`, left: "5.3%", top: "26.9%", width: "21.3%" },
    { src: `${UX}/png/rap2tCYZJ6AbxeNn.CroppedThumbnailImage`, left: "33.4%", top: "14.3%", width: "32.9%", alt: "Macaw planning flow on iPhone" },
    { src: `${UX}/png/RMGOXufpg1QYVmaR.CroppedThumbnailImage`, left: "73.1%", top: "26.9%", width: "21.3%" },
  ],
  "yolo-chat": [
    { src: `${UX}/jpeg/w4I43byLGELPwAeG.CroppedThumbnailImage`, left: "14.5%", top: "28.1%", width: "65.4%", alt: "Yolo Chat web app" },
    { src: `${UX}/png/Y9i2aLeRy1m5QrQ0.CroppedThumbnailImage`, left: "65.9%", top: "36.8%", width: "18.6%" },
  ],
};

/** Short meta line for the home cards. */
export const cardMeta: Record<string, { metric: string; line: string }> = {
  "adoption-gap": { metric: "+13pp D1 adoption in 4 weeks", line: "Growth PM · 2024" },
  "daily-planner": { metric: "Discovery → MVP", line: "Growth PM · 2022" },
  activation: { metric: "Activation 44% → 65%", line: "Growth PM · 2022–23" },
  "yolo-chat": { metric: "0→1 · 10+ user interviews", line: "Product Design Manager · 2016–2018" },
};
