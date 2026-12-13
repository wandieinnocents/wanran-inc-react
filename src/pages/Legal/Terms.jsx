import LegalLayout from './LegalLayout'
import { company } from '../../data/company'

export default function Terms() {
  return (
    <LegalLayout
      title="Terms and Conditions"
      description="The terms that apply to your use of the Wandie Global Inc. website."
      updated="December 2026"
    >
      <p>
        These terms govern your use of the {company.formalName} website. By using the website, you agree to these terms. If you do not agree, please do not use the website.
      </p>

      <h2>Use of the website</h2>
      <p>You agree to use this website lawfully and not to interfere with its operation, security or availability to others.</p>

      <h2>Information on this website</h2>
      <p>
        We aim to keep information accurate and up to date, but it is provided for general information only. Prices, packages and service descriptions may change and are confirmed only in a written quotation or agreement.
      </p>
      <p>Portfolio items and articles labelled as demonstration or draft content are illustrative and do not describe specific client engagements.</p>

      <h2>Services and quotations</h2>
      <p>
        Submitting an enquiry does not create a contract. Any engagement for services is governed by a separate quotation, invoice or agreement setting out scope, fees, timelines and responsibilities.
      </p>

      <h2>Hosting and domains</h2>
      <p>
        Hosting and domain services are subject to the policies of the relevant registries and infrastructure providers. Renewal, payment and expiry terms will be communicated when you subscribe.
      </p>

      <h2>Intellectual property</h2>
      <p>
        Unless stated otherwise, the content and design of this website belong to {company.formalName} or its licensors. You may not reproduce them for commercial purposes without permission.
      </p>

      <h2>External links</h2>
      <p>This website links to third-party services such as WhatsApp and Google Maps. We are not responsible for their content or practices.</p>

      <h2>Limitation of liability</h2>
      <p>To the extent permitted by law, we are not liable for any loss arising from the use of, or inability to use, this website.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Republic of Uganda.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a className="font-semibold text-brand-500 underline" href={`mailto:${company.contact.email}`}>{company.contact.email}</a>.
      </p>
    </LegalLayout>
  )
}
