const policyContent = {
  'privacy-policy': {
    title: 'Privacy Policy',
    introduction:
      'This policy explains how this portfolio website handles information when you browse the site or contact the developer.',
    sections: [
      {
        title: 'Information you provide',
        paragraphs: [
          'This website does not send contact-form entries to a server or store them in a website database. When you use the contact form, your email application opens a draft addressed to evc.adhan021@gmail.com with the name, email address, and message you entered. The message is only sent if you choose to send it.',
          'If you send an email, the developer may use the information in it to respond to your inquiry and discuss a potential project.',
        ],
      },
      {
        title: 'Email and external services',
        paragraphs: [
          'Your email provider processes any message you choose to send under its own privacy policy and terms. This site also links to external services such as GitHub, LinkedIn, and WhatsApp. Those services have their own policies, which apply when you visit or use them.',
        ],
      },
      {
        title: 'Data retention and your choices',
        paragraphs: [
          'Emails are retained only as needed to respond to inquiries, manage project discussions, or meet legal obligations. You may contact the developer at evc.adhan021@gmail.com to ask about information you have sent.',
        ],
      },
      {
        title: 'Changes and contact',
        paragraphs: [
          'This policy may be updated when the website or its practices change. Questions about this policy can be sent to evc.adhan021@gmail.com.',
        ],
      },
    ],
  },
  'terms-of-service': {
    title: 'Terms of Service',
    introduction:
      'By accessing this portfolio website, you agree to use it lawfully and in accordance with these terms.',
    sections: [
      {
        title: 'Website content',
        paragraphs: [
          'The portfolio, project descriptions, and other materials are provided for general information. Reasonable effort is made to keep them accurate, but the developer does not guarantee that all information is complete, current, or error-free.',
          'Unless otherwise noted, the website design and original content belong to the developer. Project names, third-party marks, and linked materials remain the property of their respective owners. Please obtain permission before copying or reusing materials.',
        ],
      },
      {
        title: 'Project inquiries',
        paragraphs: [
          'Sending an inquiry does not create a client relationship or guarantee that a project will be accepted. Any development work, deliverables, fees, schedule, and ownership terms must be agreed separately in writing before work begins.',
        ],
      },
      {
        title: 'External links',
        paragraphs: [
          'Links to third-party websites are provided for convenience. The developer does not control and is not responsible for the content, availability, or practices of those websites.',
        ],
      },
      {
        title: 'Disclaimer and changes',
        paragraphs: [
          'This website is provided on an “as is” basis to the extent permitted by law. The developer is not responsible for losses arising from reliance on website information or from third-party websites.',
          'These terms may be updated as the website changes. Continued use of the website after an update means you accept the revised terms.',
        ],
      },
    ],
  },
}

export default function LegalPage({ page }) {
  const content = policyContent[page]

  return (
    <article className="container max-w-[900px] px-4 mx-auto pt-28 pb-20">
      <a
        href="#home"
        className="inline-flex mb-8 text-sm font-medium text-[#2563EB] hover:underline dark:text-[#38BDF8]"
      >
        Back to portfolio
      </a>
      <header className="mb-10">
        <h1 className="text-4xl font-heading font-bold text-[#0F172A] dark:text-[#F1F5F9]">
          {content.title}
        </h1>
        <p className="mt-4 leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          {content.introduction}
        </p>
        <p className="mt-3 text-sm text-[#64748B] dark:text-[#94A3B8]">
          Last updated: December 18, 2026
        </p>
      </header>
      <div className="space-y-8">
        {content.sections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-3 text-xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
              {section.title}
            </h2>
            <div className="space-y-3 leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  )
}
