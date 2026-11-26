import React from "react";
import Footer from "../components/Footer";

const privacySections = [
  {
    title: "1. Information we collect",
    paragraphs: [
      "Depending on how you use our website, we may collect information you provide directly, such as your name, contact details, and information you submit when requesting a quote, contacting us, or applying for an insurance product.",
      "We may also receive basic technical information about your visit, such as your browser, device, pages viewed, and approximate usage data, through server logs or similar technologies.",
    ],
  },
  {
    title: "2. How we use your information",
    paragraphs: [
      "We use information to respond to enquiries, provide insurance-related assistance, process and follow up on quote or application requests, communicate with you, maintain and improve our website, and meet legal or regulatory requirements.",
      "We use your information only for purposes that are relevant to your request and our services, and as otherwise permitted by applicable law.",
    ],
  },
  {
    title: "3. When information may be shared",
    paragraphs: [
      "To assist with an insurance enquiry or application, we may share relevant information with insurers and other parties involved in providing or administering the requested service. We may also share information with service providers who help us operate our website or business, where appropriate safeguards are in place.",
      "We may disclose information where required by law, to respond to lawful requests, or to protect our rights, users, and services. We do not sell your personal information.",
    ],
  },
  {
    title: "4. Cookies and website technologies",
    paragraphs: [
      "Our website or its service providers may use cookies or similar technologies to support website functionality, understand site usage, and improve your experience. You can manage cookies through your browser settings; disabling some cookies may affect website features.",
    ],
  },
  {
    title: "5. Retention and security",
    paragraphs: [
      "We retain personal information for as long as reasonably necessary for the purposes described in this policy, including servicing requests and meeting legal, accounting, or regulatory obligations.",
      "We use reasonable measures designed to protect information from unauthorized access, loss, or misuse. No method of online transmission or storage can be guaranteed completely secure.",
    ],
  },
  {
    title: "6. Your choices and requests",
    paragraphs: [
      "You may contact us to request access to, correction of, or deletion of personal information you have provided, or to raise a privacy concern. We may need to verify your identity and may retain information where required or permitted by law.",
      "If you no longer wish to receive non-essential communications, you can ask us to stop sending them. Service-related messages may still be necessary to respond to your request.",
    ],
  },
  {
    title: "7. Third-party websites",
    paragraphs: [
      "Our website may contain links to websites operated by insurers or other third parties. Their privacy policies and practices apply when you visit those websites. We encourage you to review them before providing information.",
    ],
  },
  {
    title: "8. Updates to this policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. Any revised version will be posted on this page and will apply from the date it is published.",
    ],
  },
];

const PrivacyPolicy = () => (
  <div className="min-h-screen bg-gradient-to-br from-white via-red-50/40 to-blue-50/50 text-gray-800">
    <main className="mx-auto max-w-5xl px-5 py-16 md:px-10 md:py-24">
      <header className="mb-10 border-b border-gray-200 pb-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-red-600">
          Griva Insurance Solution
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 max-w-3xl leading-7 text-gray-600">
          This policy explains how we collect, use, and protect information when
          you visit our website or contact us about our services.
        </p>
      </header>

      <div className="space-y-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-10">
        {privacySections.map((section) => (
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
            For privacy questions or requests, email{" "}
            <a className="font-medium text-red-600 hover:underline" href="mailto:grivafin@gmail.com">
              grivafin@gmail.com
            </a>{" "}
            or call +91 99044 01900. You can also write to Griva Insurance
            Solution, Shop no 10, 1st floor Avadhpuri Shopping Center, near
            Vishwas City 1, Ghatlodiya, Ahmedabad, Gujarat 380061.
          </p>
        </section>
      </div>
    </main>
    <Footer />
  </div>
);

export default PrivacyPolicy;