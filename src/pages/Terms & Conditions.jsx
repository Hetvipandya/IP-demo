import React from "react";
import Footer from "../components/Footer";

const termsSections = [
  {
    title: "1. About these terms",
    paragraphs: [
      "These Terms & Conditions apply to your access to and use of the Griva Insurance Solution website and the information and services made available through it. By using this website, you agree to these terms. If you do not agree, please do not use the website.",
      "Griva Insurance Solution provides insurance-related information and assistance. We are not the insurer, and the insurance contract is between you and the insurer named in your policy documents.",
    ],
  },
  {
    title: "2. Information and insurance applications",
    paragraphs: [
      "Website content is provided for general information and is not a substitute for the policy wording, schedule, proposal form, or other documents issued by an insurer. Product features, eligibility, premiums, exclusions, limits, and terms are determined by the relevant insurer and may change.",
      "A quote, enquiry, or application submitted through this website is not itself confirmation of cover. Cover begins only when the insurer accepts the proposal and issues or confirms the policy, subject to its terms. Please review all policy documents and ask the insurer or our team if anything is unclear.",
    ],
  },
  {
    title: "3. Your responsibilities",
    paragraphs: [
      "You agree to provide accurate, complete, and current information when making an enquiry or submitting details for an insurance quote or application. Inaccurate or incomplete information may affect an insurer's decision, the terms offered, or the validity of a claim.",
      "You are responsible for keeping your account credentials confidential, where applicable, and for activity carried out using your account. Please notify us promptly if you believe your account has been used without authorization.",
    ],
  },
  {
    title: "4. Acceptable use",
    paragraphs: [
      "You must use this website lawfully and must not interfere with its operation, attempt unauthorized access, introduce malicious code, or use the website in a way that could harm others or our systems.",
      "We may update, suspend, or discontinue any part of the website where reasonably necessary, including for maintenance, security, or operational reasons.",
    ],
  },
  {
    title: "5. Third-party services and links",
    paragraphs: [
      "This website may link to insurer websites or other third-party services. Those services are governed by their own terms and privacy practices. We do not control and are not responsible for third-party content, availability, or services.",
    ],
  },
  {
    title: "6. Intellectual property",
    paragraphs: [
      "Unless stated otherwise, the website's text, branding, graphics, and other materials belong to Griva Insurance Solution or their respective rights holders. You may use the website for personal, non-commercial purposes, but may not reproduce or commercially exploit its content without prior permission, except as permitted by law.",
    ],
  },
  {
    title: "7. Liability",
    paragraphs: [
      "We take reasonable care to keep website information useful and current, but do not guarantee that it is complete, error-free, or continuously available. To the extent permitted by applicable law, Griva Insurance Solution is not liable for indirect or consequential loss arising from use of, or inability to use, this website. Nothing in these terms limits liability that cannot lawfully be limited.",
      "Insurance coverage, claims, and benefits are governed by the relevant insurer's policy documents and applicable law. Any claim decision is made by the insurer.",
    ],
  },
  {
    title: "8. Changes and governing law",
    paragraphs: [
      "We may revise these terms by publishing an updated version on this page. The revised terms apply from the date they are posted. These terms are governed by the laws of India, subject to applicable legal requirements.",
    ],
  },
];

const TermsAndConditions = () => (
  <div className="min-h-screen bg-gradient-to-br from-white via-red-50/40 to-blue-50/50 text-gray-800">
    <main className="mx-auto max-w-5xl px-5 py-16 md:px-10 md:py-24">
      <header className="mb-10 border-b border-gray-200 pb-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-red-600">
          Griva Insurance Solution
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 max-w-3xl leading-7 text-gray-600">
          Please read these terms before using our website or requesting
          insurance-related information and assistance.
        </p>
      </header>

      <div className="space-y-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-10">
        {termsSections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-3 leading-7 text-gray-600 last:mb-0">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">9. Contact us</h2>
          <p className="leading-7 text-gray-600">
            Questions about these terms? Contact us at{" "}
            <a className="font-medium text-red-600 hover:underline" href="mailto:grivafin@gmail.com">
              grivafin@gmail.com
            </a>{" "}
            or call +91 99044 01900.
          </p>
        </section>
      </div>
    </main>
    <Footer />
  </div>
);

export default TermsAndConditions;