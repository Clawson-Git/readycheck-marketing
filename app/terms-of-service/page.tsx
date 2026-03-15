import { generatePageMetadata } from "@/lib/seo"

export const metadata = generatePageMetadata({
  title: "Terms of Service",
  description:
    "ReadyCheck terms of service. The rules and guidelines for using our AI readiness assessment platform.",
  path: "/terms-of-service",
})

export default function TermsOfServicePage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Terms of Service
        </h1>
        <p className="text-sm text-gray-500 mb-12">
          Last updated: March 2026
        </p>

        <div className="prose prose-gray prose-lg max-w-none">
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) govern your access to
            and use of ReadyCheck (operated by RAC Projects AI,
            &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;),
            including the website at readycheck.ai and all related services
            (collectively, the &ldquo;Service&rdquo;). By using the Service, you
            agree to be bound by these Terms.
          </p>

          <h2>1. Acceptance of Terms</h2>
          <p>
            By creating an account or using the Service in any way, you
            acknowledge that you have read, understood, and agree to be bound by
            these Terms and our{" "}
            <a href="/privacy-policy">Privacy Policy</a>. If you are using the
            Service on behalf of an organization, you represent that you have the
            authority to bind that organization to these Terms.
          </p>
          <p>
            If you do not agree to these Terms, do not use the Service.
          </p>

          <h2>2. Service Description</h2>
          <p>
            ReadyCheck is a SaaS platform that enables consultants, agencies,
            and advisory firms to create branded AI readiness assessments.
            Prospects complete these assessments, and results are delivered as
            scored reports with lead data. The Service includes assessment
            creation tools, branded report generation, lead capture, CRM
            integrations, and related features as described on our website.
          </p>
          <p>
            We reserve the right to modify, suspend, or discontinue any part of
            the Service at any time, with or without notice.
          </p>

          <h2>3. User Accounts</h2>
          <p>
            To access certain features, you must create an account. You agree
            to:
          </p>
          <ul>
            <li>Provide accurate, current, and complete registration
              information.</li>
            <li>Maintain the security of your account credentials.</li>
            <li>Notify us immediately of any unauthorized access to your
              account.</li>
            <li>Accept responsibility for all activity that occurs under your
              account.</li>
          </ul>
          <p>
            We reserve the right to suspend or terminate accounts that violate
            these Terms or that we reasonably believe are being used
            fraudulently.
          </p>

          <h2>4. Acceptable Use</h2>
          <p>You agree not to use the Service to:</p>
          <ul>
            <li>Violate any applicable law, regulation, or third-party
              rights.</li>
            <li>Distribute malware, spam, or any harmful content.</li>
            <li>Attempt to gain unauthorized access to the Service or its
              related systems.</li>
            <li>Interfere with or disrupt the integrity or performance of the
              Service.</li>
            <li>Collect or harvest data from the Service except through
              approved integrations.</li>
            <li>Resell, sublicense, or redistribute the Service without written
              permission.</li>
            <li>Use the Service to create assessments that are misleading,
              fraudulent, or designed to deceive respondents.</li>
          </ul>

          <h2>5. Intellectual Property</h2>
          <h3>Our Property</h3>
          <p>
            The Service, including its design, code, features, documentation,
            and branding, is owned by RAC Projects AI and protected by
            intellectual property laws. These Terms do not grant you any
            ownership rights in the Service.
          </p>
          <h3>Your Content</h3>
          <p>
            You retain ownership of the content you create using the Service,
            including assessment questions, branding assets, and configurations.
            By uploading content, you grant us a limited, non-exclusive license
            to use, store, and display it solely to provide the Service to you.
          </p>
          <h3>Respondent Data</h3>
          <p>
            Assessment respondent data belongs to the account holder who created
            the assessment. You are responsible for handling respondent data in
            compliance with applicable privacy laws and your own privacy
            disclosures.
          </p>

          <h2>6. Payment Terms</h2>
          <p>
            Paid plans are billed on a monthly or annual basis, as selected at
            the time of purchase. All fees are stated in USD and are
            non-refundable except as required by law.
          </p>
          <ul>
            <li>
              <strong>Billing:</strong> Payment is processed through our
              third-party payment provider (Paddle). You authorize recurring
              charges to your payment method.
            </li>
            <li>
              <strong>Price changes:</strong> We may change pricing with 30
              days&apos; notice. Your continued use after a price change
              constitutes acceptance.
            </li>
            <li>
              <strong>Failed payments:</strong> If a payment fails, we may
              suspend access until the balance is resolved.
            </li>
            <li>
              <strong>Free plan:</strong> The Free plan is provided as-is with
              limited features and usage caps. We reserve the right to modify
              Free plan terms at any time.
            </li>
          </ul>

          <h2>7. Termination</h2>
          <p>
            You may cancel your account at any time through the Service or by
            contacting us. Upon cancellation:
          </p>
          <ul>
            <li>Your access to paid features ends at the close of your current
              billing period.</li>
            <li>Your assessment data will be retained for 30 days, after which
              it may be permanently deleted.</li>
            <li>Respondent data associated with your assessments will be deleted
              in accordance with our data retention policy.</li>
          </ul>
          <p>
            We may terminate or suspend your account immediately, without prior
            notice, if you violate these Terms or if we determine your use poses
            a risk to the Service or other users.
          </p>

          <h2>8. Disclaimers</h2>
          <p>
            The Service is provided &ldquo;as is&rdquo; and &ldquo;as
            available&rdquo; without warranties of any kind, whether express or
            implied, including warranties of merchantability, fitness for a
            particular purpose, and non-infringement.
          </p>
          <p>
            We do not guarantee that the Service will be uninterrupted,
            error-free, or secure. Assessment scores and reports are generated
            based on respondent inputs and our scoring framework. They are
            intended as diagnostic tools, not definitive evaluations.
          </p>

          <h2>9. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, RAC Projects AI and its
            officers, directors, employees, and agents shall not be liable for
            any indirect, incidental, special, consequential, or punitive
            damages, including loss of profits, data, or business opportunities,
            arising out of or related to your use of the Service.
          </p>
          <p>
            Our total aggregate liability for any claims arising under these
            Terms shall not exceed the amount you paid us in the twelve (12)
            months preceding the claim.
          </p>

          <h2>10. Indemnification</h2>
          <p>
            You agree to indemnify and hold harmless RAC Projects AI from any
            claims, damages, losses, or expenses (including reasonable
            attorneys&apos; fees) arising from your use of the Service, your
            violation of these Terms, or your violation of any third-party
            rights.
          </p>

          <h2>11. Governing Law</h2>
          <p>
            These Terms are governed by and construed in accordance with the laws
            of the State of Nevada, without regard to its conflict of law
            principles. Any disputes arising under these Terms shall be resolved
            in the state or federal courts located in Washoe County, Nevada.
          </p>

          <h2>12. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time. We will notify you of
            material changes by posting the updated Terms on this page and
            updating the &ldquo;Last updated&rdquo; date. Your continued use of
            the Service after changes are posted constitutes acceptance.
          </p>

          <h2>13. Contact</h2>
          <p>
            If you have questions about these Terms, contact us at:
          </p>
          <p>
            <strong>ReadyCheck (operated by RAC Projects AI)</strong>
            <br />
            Email:{" "}
            <a href="mailto:legal@readycheck.ai">legal@readycheck.ai</a>
          </p>
        </div>
      </div>
    </div>
  )
}
