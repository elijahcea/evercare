import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | EverCare Agency",
  description:
    "How EverCare Agency collects, uses, and protects your information.",
};

const sections = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    body: "We may collect the following types of information: Name, address, telephone number, email address, date of birth, Medicare Beneficiary Identifier (Medicare number) or, only when needed, Social Security number. We may also collect current Medicare, Medigap, Medicare Advantage, Part D, or other insurance plan details. Additional information include medical conditions, doctors you see, prescription drugs and dosages, pharmacies, and care needs. We may also collect date, time, and length of your call, and a recording of the call (see Call Recording). Our website may automatically receive basic technical data when you visit, such as your IP address, browser type, device type, pages viewed, and the date and time of your visit. Our web host or analytics provider may collect this data through server logs and cookies.",
  },
  {
    id: "how-we-use-information",
    title: "How We Use Your Information",
    body: "We use your information to provide Medicare insurance guidance and to run our agency. Specifically, we use it to: verify your identity and look up your current coverage. Identify Medicare plans whose benefits, doctors, pharmacies, and drug coverage fit your needs. Explain your options and, if you choose, help you enroll in a plan or change plans. Follow up on your request, including returning calls or sending plan materials you asked for. Provide ongoing service, such as reviewing your coverage at annual enrollment. Keep records, train and supervise our agents, and monitor quality. Comply with federal and state laws, carrier requirements, and CMS rules. We use your health information only to find plans that suit your needs and to carry out your requests. We do not use it for any unrelated purpose. We do not make eligibility or underwriting decisions about you.",
  },
  {
    id: "how-we-share-information",
    title: "How We Share Your Information",
    body: "We do not sell your personal information, and we do not share it with third parties for their own marketing. We share information only in these limited situations: Insurance carriers and plan sponsors. If you choose to enroll or ask for a quote, we send the information needed to process your request to the carrier. • Service providers. Companies that help us run the agency, such as our phone system, call-recording, customer-management, and IT vendors, may handle your information. They may use it only to provide services to us and must protect it. • Government and regulators. We disclose information to CMS, state insurance regulators, or other authorities when the law or an audit requires it. • Legal protection. We may disclose information to respond to a subpoena or court order, or to protect against fraud or other unlawful activity. • Business changes. If our agency is sold or merged, your information may transfer to the new owner, who must honor this policy. • With your permission. We share information with anyone else only if you tell us to, or authorize us in writing.",
  },
  {
    id: "call-recording",
    title: "Call Recording",
    body: "We may record calls for quality assurance, training, compliance, and record-keeping. Federal rules require Medicare plan sellers to record certain marketing, sales, and enrollment calls and keep the recordings for a set period. We tell you at the start of a call if it is being recorded. Recordings may contain the personal and health information you share, and we protect them as described in this policy.",
  },
  {
    id: "data-security",
    title: "Data Security",
    body: "We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. However, no system is completely secure, so we cannot guarantee absolute security. If a breach of your information occurs, we will notify you and any required authorities as the law requires.",
  },
  {
    id: "your-choices",
    title: "Your Choices & Rights",
    body: "You may contact us at any time to: • Ask what personal information we hold about you. • Ask us to correct information that is wrong or out of date. • Ask us to delete your information, except where we must keep it by law. • Tell us not to contact you for marketing, by phone, mail, or email. • Withdraw any permission you have given us, such as permission to share information. To make a request, call [Phone] or email [Email]. We may need to verify your identity first, and we will respond within a reasonable time, and within any deadline the law sets. Residents of some states have additional privacy rights under state law.",
  },
  {
    id: "cookies",
    title: "Cookies & Tracking",
    body: "We may use cookies and similar tracking technologies to enhance your experience on our website. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, some features of our website may not function properly without cookies. We may use third-party analytics services (such as Google Analytics) to help us understand how visitors use our site. These services may collect information about your use of our website and other websites over time.",
  },
  {
    id: "health-information",
    title: "HIPAA and Health Information",
    body: "To the extent we collect Protected Health Information (PHI) in connection with insurance enrollment, we comply with the Health Insurance Portability and Accountability Act (HIPAA). PHI is used only for treatment, payment, and healthcare operations as permitted by law. We maintain appropriate administrative, technical, and physical safeguards to protect your health information.",
  },
  {
    id: "childrens-privacy",
    title: "Children's Privacy",
    body: "Our website is not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a minor, please contact us immediately.",
  },
  {
    id: "third-party-links",
    title: "Third-party Links",
    body: "Our website may link to other sites, such as Medicare.gov or insurance carriers. We do not control those sites and are not responsible for their privacy practices. Please read their policies.",
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    body: "We may update this policy from time to time. The effective date at the top shows when it was last revised. We encourage you to review it periodically.",
  },
  {
    id: "contact",
    title: "Contact Us",
    body: "If you have questions about this policy or want to make a request, please contact us: [email] [phone]",
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 11, 2026"
      intro="The EverCare Insurance Agency and our affiliates and subsidiaries (collectively, “EverCare Agency,” “we,” or “us”) respect and value your privacy. This Privacy Policy explains the kinds of information we may collect, and how we intend to use and share that information when you vist our website or contact us about Medicare and health insurance products.. By using our website or services, you agree to the collection and use of information in accordance with this policy. If you do not agree, please do not use our website."
      sections={sections}
    />
  );
}
