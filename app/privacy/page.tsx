import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | EverCare Agency",
  description: "How EverCare Agency collects, uses, and protects your information.",
};

const sections = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    body: "[List the types of information you collect, such as name, phone number, email, and ZIP code submitted through forms on this site.]",
  },
  {
    id: "how-we-use-information",
    title: "How We Use Your Information",
    body: "[Explain how the information is used, such as to connect clients with a licensed agent and provide plan information.]",
  },
  {
    id: "how-we-share-information",
    title: "How We Share Your Information",
    body: "[Explain whether information is shared with carriers, partners, or service providers, and under what circumstances.]",
  },
  {
    id: "data-security",
    title: "Data Security",
    body: "[Describe the measures taken to protect client information.]",
  },
  {
    id: "your-choices",
    title: "Your Choices & Rights",
    body: "[Explain how clients can opt out of communications or request their information be updated or deleted.]",
  },
  {
    id: "cookies",
    title: "Cookies & Tracking",
    body: "[Describe any cookies or tracking technologies used on this website, if applicable.]",
  },
  {
    id: "childrens-privacy",
    title: "Children's Privacy",
    body: "[State that the site is not directed at children and is not intended to collect information from minors.]",
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    body: "[Explain how and when this policy may be updated, and how clients will be notified.]",
  },
  {
    id: "contact",
    title: "Contact Us",
    body: "[Provide contact information for privacy-related questions.]",
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="[Month Day, Year]"
      intro="[Add a short summary explaining your commitment to protecting client privacy.]"
      sections={sections}
    />
  );
}
