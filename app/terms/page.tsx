import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions | EverCare Agency",
  description: "The terms and conditions for using the EverCare Agency website.",
};

const sections = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    body: "[Explain that by using this website, visitors agree to these terms and conditions.]",
  },
  {
    id: "use-of-site",
    title: "Use of This Website",
    body: "[Describe acceptable use of the website and any restrictions.]",
  },
  {
    id: "not-insurance-advice",
    title: "No Guarantee of Coverage",
    body: "[Clarify that information on this site is for general purposes only and does not guarantee eligibility, enrollment, or coverage.]",
  },
  {
    id: "licensed-agents",
    title: "Licensed Agents Disclaimer",
    body: "[Include disclosures about agent licensing, the states you're licensed in, and that recommendations are not a substitute for plan documents.]",
  },
  {
    id: "third-party-links",
    title: "Third-Party Links",
    body: "[Explain that the site may link to third-party sites, such as carrier websites, which are not controlled by this agency.]",
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    body: "[Add your agency's limitation of liability language.]",
  },
  {
    id: "governing-law",
    title: "Governing Law",
    body: "[State which state's laws govern these terms.]",
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    body: "[Explain how and when these terms may be updated.]",
  },
  {
    id: "contact",
    title: "Contact Us",
    body: "[Provide contact information for questions about these terms.]",
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="[Month Day, Year]"
      intro="[Add a short summary of what these terms cover.]"
      sections={sections}
    />
  );
}
