import { generatePageMetadata } from "@/lib/seo"

export const metadata = generatePageMetadata({
  title: "Privacy Policy",
  description:
    "ReadyCheck privacy policy. Learn how we collect, use, and protect your data.",
  path: "/privacy-policy",
})

export default function PrivacyPolicyPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 mb-12">
          Last updated: March 2026
        </p>

        <div className="prose prose-gray prose-lg max-w-none">
          <p>
            ReadyCheck (operated by RAC Projects AI, &ldquo;we,&rdquo;
            &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is committed to protecting
            your privacy. This Privacy Policy explains how we collect, use,
            disclose, and safeguard your information when you use our website and
            SaaS platform at readycheck.ai (the &ldquo;Service&rdquo;).
          </p>
          <p>
            By using the Service, you agree to the collection and use of
            information in accordance with this policy. If you do not agree,
            please do not use the Service.
          </p>

          <h2>Information We Collect</h2>

          <h3>Information You Provide</h3>
          <ul>
            <li>
              <strong>Account information:</strong> name, email address, company
              name, and password when you create an account.
            </li>
            <li>
              <strong>Payment information:</strong> billing details processed
              through our third-party payment provider (Paddle). We do not store
              credit card numbers on our servers.
            </li>
            <li>
              <strong>Assessment data:</strong> questions, branding assets, and
              configuration you upload to create assessments.
            </li>
            <li>
              <strong>Respondent data:</strong> information collected from
              individuals who complete assessments created through the Service,
              including name, email, company, and assessment responses.
            </li>
            <li>
              <strong>Communications:</strong> messages you send to us through
              support channels or email.
            </li>
          </ul>

          <h3>Information Collected Automatically</h3>
          <ul>
            <li>
              <strong>Usage data:</strong> pages visited, features used, time
              spent on the Service, and interaction patterns.
            </li>
            <li>
              <strong>Device information:</strong> browser type, operating
              system, device type, and screen resolution.
            </li>
            <li>
              <strong>Log data:</strong> IP address, access times, referring
              URLs, and error logs.
            </li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide, maintain, and improve the Service.</li>
            <li>Process transactions and send related information, including
              purchase confirmations and invoices.</li>
            <li>Send administrative messages, security alerts, and support
              communications.</li>
            <li>Respond to your comments, questions, and support requests.</li>
            <li>Monitor and analyze usage trends to improve user experience.</li>
            <li>Detect, prevent, and address technical issues and fraud.</li>
            <li>Send marketing communications (only with your consent, and you
              can opt out at any time).</li>
          </ul>

          <h2>Information Sharing</h2>
          <p>
            We do not sell your personal information. We may share information in
            the following circumstances:
          </p>
          <ul>
            <li>
              <strong>Service providers:</strong> with third-party vendors who
              perform services on our behalf (hosting, analytics, payment
              processing, email delivery).
            </li>
            <li>
              <strong>Assessment creators:</strong> respondent data is shared
              with the consultant or agency that created the assessment. They are
              responsible for their own use of that data.
            </li>
            <li>
              <strong>Legal requirements:</strong> when required by law,
              regulation, or legal process.
            </li>
            <li>
              <strong>Business transfers:</strong> in connection with a merger,
              acquisition, or sale of assets, your information may be
              transferred.
            </li>
          </ul>

          <h2>Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your
            information, including encryption in transit (TLS) and at rest,
            access controls, and regular security assessments. However, no
            method of electronic transmission or storage is 100% secure, and we
            cannot guarantee absolute security.
          </p>

          <h2>Data Retention</h2>
          <p>
            We retain your account information for as long as your account is
            active or as needed to provide the Service. Assessment respondent
            data is retained according to the assessment creator&apos;s plan and
            settings. You may request deletion of your data at any time by
            contacting us.
          </p>

          <h2>Cookies and Tracking</h2>
          <p>We use cookies and similar technologies to:</p>
          <ul>
            <li>Keep you signed in and remember your preferences.</li>
            <li>Understand how you use the Service and improve it.</li>
            <li>Measure the effectiveness of our marketing efforts.</li>
          </ul>
          <p>
            You can control cookies through your browser settings. Disabling
            cookies may affect your ability to use certain features of the
            Service.
          </p>
          <p>
            We use analytics tools (such as PostHog) to understand usage
            patterns. These tools may collect information about your use of the
            Service and report it to us in aggregate form.
          </p>

          <h2>Your Rights</h2>
          <p>Depending on your location, you may have the right to:</p>
          <ul>
            <li>Access the personal information we hold about you.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion of your personal information.</li>
            <li>Object to or restrict certain processing of your data.</li>
            <li>Request a portable copy of your data.</li>
            <li>Withdraw consent for marketing communications at any time.</li>
          </ul>
          <p>
            To exercise any of these rights, contact us at{" "}
            <a href="mailto:privacy@readycheck.ai">privacy@readycheck.ai</a>.
            We will respond within 30 days.
          </p>

          <h2>Children&apos;s Privacy</h2>
          <p>
            The Service is not intended for individuals under the age of 18. We
            do not knowingly collect personal information from children. If we
            learn that we have collected data from a child, we will delete it
            promptly.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you of material changes by posting the updated policy on this page
            and updating the &ldquo;Last updated&rdquo; date. Your continued use
            of the Service after changes are posted constitutes acceptance of the
            revised policy.
          </p>

          <h2>Contact</h2>
          <p>
            If you have questions about this Privacy Policy or our data
            practices, contact us at:
          </p>
          <p>
            <strong>ReadyCheck (operated by RAC Projects AI)</strong>
            <br />
            Email:{" "}
            <a href="mailto:privacy@readycheck.ai">privacy@readycheck.ai</a>
          </p>
        </div>
      </div>
    </div>
  )
}
