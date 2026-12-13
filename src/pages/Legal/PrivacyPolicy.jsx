import LegalLayout from './LegalLayout'
import { company } from '../../data/company'

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="How Wandie Global Inc. collects, uses and protects personal information shared through this website."
      updated="December 2026"
    >
      <p>
        {company.formalName} (“we”, “us”, “our”) respects your privacy. This policy explains how we handle personal information when you visit our website or contact us.
      </p>

      <h2>Information we collect</h2>
      <p>We may collect information that you choose to provide, such as when you complete an enquiry form or contact us by phone, email or WhatsApp, including:</p>
      <ul>
        <li>Your name, organisation, email address and phone number</li>
        <li>Details about your project, budget or timeline</li>
        <li>Any other information you include in your message</li>
      </ul>
      <p>Like most websites, basic technical information (such as browser type and pages visited) may be recorded by our hosting provider or analytics tools, where enabled.</p>

      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your enquiries and provide quotations</li>
        <li>To deliver and support the services you request</li>
        <li>To improve our website and services</li>
        <li>To send updates, only where you have agreed to receive them</li>
      </ul>

      <h2>Sharing your information</h2>
      <p>
        We do not sell your personal information. We may share it with trusted service providers who help us operate our business (for example, hosting or communication providers), or where required by law.
      </p>

      <h2>Third-party services</h2>
      <p>
        Our website links to and may embed third-party services such as WhatsApp and Google Maps. These services have their own privacy policies, and we encourage you to review them.
      </p>

      <h2>Data retention and security</h2>
      <p>
        We keep personal information only for as long as needed for the purposes described above, and take reasonable measures to protect it against unauthorised access or misuse.
      </p>

      <h2>Your rights</h2>
      <p>
        You may request access to, correction of or deletion of the personal information we hold about you, subject to applicable law, including the Data Protection and Privacy Act of Uganda.
      </p>

      <h2>Contact us</h2>
      <p>
        For privacy questions, contact us at <a className="font-semibold text-brand-500 underline" href={`mailto:${company.contact.email}`}>{company.contact.email}</a> or call{' '}
        <a className="font-semibold text-brand-500 underline" href={`tel:${company.contact.phones[0].tel}`}>{company.contact.phones[0].display}</a>. Our location: {company.contact.address}.
      </p>
    </LegalLayout>
  )
}
