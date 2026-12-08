export type Carrier = {
  name: string;
  url: string;
  /** File name (without extension) in public/images/carriers/ */
  slug: string;
};

export const CARRIERS: Carrier[] = [
  { name: "Aetna", url: "https://www.aetna.com/", slug: "aetna" },
  { name: "UnitedHealthcare", url: "https://www.uhc.com/", slug: "unitedhealthcare" },
  { name: "Simply Healthcare", url: "https://www.simplyhealthcareplans.com/", slug: "simply-healthcare" },
  { name: "Devoted Health", url: "https://www.devoted.com/", slug: "devoted-health" },
  { name: "Wellcare", url: "https://www.wellcare.com/", slug: "wellcare" },
  { name: "Gold Kidney", url: "https://www.goldkidney.com/", slug: "gold-kidney" },
  { name: "HealthSpring", url: "https://www.healthspring.com/", slug: "healthspring" },
  { name: "Solis Health Plans", url: "https://solishealthplans.com/", slug: "solis-health-plans" },
  { name: "Molina Healthcare", url: "https://www.molinahealthcare.com/en", slug: "molina-healthcare" },
  { name: "Humana", url: "https://www.humana.com/", slug: "humana" },
  { name: "Anthem Blue Cross", url: "https://www.anthembluecross.com/", slug: "anthem-blue-cross" },
  { name: "Wellpoint", url: "https://www.wellpoint.com/", slug: "wellpoint" },
  { name: "Guarantee Trust Life", url: "https://gtlic.com/", slug: "guarantee-trust-life" },
  { name: "Mutual of Omaha", url: "https://www.mutualofomaha.com/", slug: "mutual-of-omaha" },
  { name: "Wellabe", url: "https://www.wellabe.com/home", slug: "wellabe" },
  { name: "SCAN Health Plan", url: "https://www.scanhealthplan.com/", slug: "scan" },
];
