export type Carrier = {
  name: string;
  url: string;
  /** File name (without extension) in public/images/carriers/ */
  logo: string;
  slug: string;
};

export const CARRIERS: Carrier[] = [
  {
    name: "Aetna",
    url: "https://www.aetna.com/",
    slug: "aetna",
    logo: "/images/carriers/aetna.webp",
  },
  {
    name: "UnitedHealthcare",
    url: "https://www.uhc.com/",
    slug: "unitedhealthcare",
    logo: "/images/carriers/united-healthcare.webp",
  },
  {
    name: "Anthem Blue Cross",
    url: "https://www.anthembluecross.com/",
    slug: "anthem-blue-cross",
    logo: "/images/carriers/anthem-blue-cross.webp",
  },
  {
    name: "SCAN Health Plan",
    url: "https://www.scanhealthplan.com/",
    slug: "scan",
    logo: "/images/carriers/scan.png",
  },
  {
    name: "Devoted Health",
    url: "https://www.devoted.com/",
    slug: "devoted-health",
    logo: "/images/carriers/devoted.png",
  },
  {
    name: "Humana",
    url: "https://www.humana.com/",
    slug: "humana",
    logo: "/images/carriers/humana.webp",
  },
  {
    name: "Wellcare",
    url: "https://www.wellcare.com/",
    slug: "wellcare",
    logo: "/images/carriers/wellcare.png",
  },
  {
    name: "Gold Kidney",
    url: "https://www.goldkidney.com/",
    slug: "gold-kidney",
    logo: "/images/carriers/gold-kidney.webp",
  },
  {
    name: "HealthSpring",
    url: "https://www.healthspring.com/",
    slug: "healthspring",
    logo: "/images/carriers/healthspring.svg",
  },
  {
    name: "Solis Health Plans",
    url: "https://solishealthplans.com/",
    slug: "solis-health-plans",
    logo: "/images/carriers/solis.svg",
  },
  {
    name: "Simply Healthcare",
    url: "https://www.simplyhealthcareplans.com/",
    slug: "simply-healthcare",
    logo: "/images/carriers/simply-healthcare.png",
  },
  {
    name: "Molina Healthcare",
    url: "https://www.molinahealthcare.com/en",
    slug: "molina-healthcare",
    logo: "/images/carriers/molina-healthcare.png",
  },
  {
    name: "Wellpoint",
    url: "https://www.wellpoint.com/",
    slug: "wellpoint",
    logo: "/images/carriers/wellpoint.svg",
  },
  {
    name: "Guarantee Trust Life",
    url: "https://gtlic.com/",
    slug: "guarantee-trust-life",
    logo: "/images/carriers/guarantee-trust-life.png",
  },
  {
    name: "Mutual of Omaha",
    url: "https://www.mutualofomaha.com/",
    slug: "mutual-of-omaha",
    logo: "/images/carriers/mutual-of-omaha.webp",
  },
  {
    name: "Wellabe",
    url: "https://www.wellabe.com/home",
    slug: "wellabe",
    logo: "/images/carriers/wellabe.png",
  },
];
