export type Project = {
  slug: string;
  title: string;
  type: "Web" | "Data" | "Creative";
  summary: string;
  cover: string; // image path
  metrics?: { label: string; value: string }[];
  stack?: string[];
};

export const projects: Project[] = [
  {
    slug: "sperrin-site",
    title: "Sperrin Law Website",
    type: "Web",
    summary: "High-trust law firm site with fast static hosting.",
    cover: "/images/sperrin.jpg",
    metrics: [{ label: "LCP", value: "<1.2s" }],
    stack: ["React", "Tailwind", "S3+CloudFront"],
  },
  {
    slug: "dataset-automation",
    title: "Dataset Automation",
    type: "Data",
    summary: "Pipeline to generate validated CSV/TXT exports.",
    cover: "/images/data.jpg",
    stack: ["Python", "AWS", "GitHub Actions"],
  },
  {
    slug: "artist-portraits",
    title: "Artist Portraits",
    type: "Creative",
    summary: "Cinematic headshots & brand images.",
    cover: "/images/portraits.jpg",
  },
];
