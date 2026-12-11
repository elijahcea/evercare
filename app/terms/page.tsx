import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions | EverCare Agency",
  description:
    "The terms and conditions for using the EverCare Agency website.",
};

const sections = [
  {
    id: "our-services",
    title: "Our Services",
    body: "We help people understand and compare Medicare options, including Medicare Advantage, Medicare Supplement (Medigap), and Part D prescription drug plans. We are paid by insurance carriers when you enroll in certain plans. You pay no fee to us for our guidance. We are not affiliated with, endorsed by, or acting for the federal Medicare program, the Centers for Medicare & Medicaid Services (CMS), or any government agency. We do not offer every plan available in your area. Our website;s content is provided for general information. Nothing on the Site is a plan enrollment, an offer of coverage, or a guarantee of eligibility.",
  },
  {
    id: "not-legal-adivce",
    title: "No Legal or Professional Advice",
    body: "The information provided on this website is for general informational purposes only and does not constitute legal, financial, medical, or tax advice. Plan information, benefits, premiums, and availability are subject to change. Always review the Summary of Benefits and Evidence of Coverage (EOC) for any plan before enrolling. Consult a qualified professional for advice specific to your situation.",
  },
  {
    id: "no-enrollment-obligation",
    title: "No Obligation to Enroll",
    body: "Using our services does not obligate you to enroll in any insurance plan. Our agents provide information and guidance to help you make an informed decision. Enrollment is entirely at your discretion. Plan availability varies by location and is subject to carrier approval.",
  },
  {
    id: "third-party-links",
    title: "Third-Party Links",
    body: "Our website may link to other websites, including Medicare.gov and insurance carriers. We do not control those sites and are not responsible for their content, accuracy, or privacy practices. A link is not an endorsement. You use linked sites at your own risk.",
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    body: "Our website is provided “as is” and “as available.” To the fullest extent the law allows, we make no warranties of any kind about the website, including that it will be uninterrupted, error-free, or free of harmful components. To the fullest extent the law allows, we are not liable for indirect, incidental, or consequential damages arising from your use of the website or from relying on its content. Our total liability for any claim related to the website will not exceed the amount paid by you, if any, for our services. These limits apply only to your use of the website. They do not limit any duty we owe you as a licensed insurance agent under state law, and they do not apply where the law prohibits such limits.",
  },
  {
    id: "governing-law",
    title: "Governing Law",
    body: "These Terms are governed by the laws of the State of Florida, without regard to conflict-of-law rules. Any dispute about the Site will be heard in the state or federal courts located in Broward County, Florida, unless the law requires otherwise.",
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    body: "We may update these Terms at any time by posting the new version on the Site with a new effective date. Continued use of the website means you accept the update.",
  },
  {
    id: "contact",
    title: "Contact Us",
    body: "Contact us if you have questions about these terms: [email] [phone]",
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="December 11, 2026"
      intro="These Terms and Conditions (“Terms”) govern your use of the website at evercareagency.com, operated by EverCare Insurance Agency (“EverCare Insurance Agency,” “we,” “us,” or “our”), an independent insurance agency. By using the website, you agree to these Terms. If you do not agree, please do not use the website. These Terms apply only to the website and to general use of our website. Telephone services are also described below."
      sections={sections}
    />
  );
}
