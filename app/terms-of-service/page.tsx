import Link from 'next/link';
import { site } from '@/lib/config';

export const metadata = {
  title: "Terms of service",
  description: "Terms for using Visibility OS public research and its current private Google reporting pilot.",
  alternates: { canonical: `${site.url}/terms-of-service` },
};

export default function Page() {
  return (
    <main className="shell">
      <article className="prose" style={{padding: '56px 0 32px', overflowWrap: 'anywhere'}}>
        <span className="eyebrow">Terms of use</span>
        <h1>Terms of service</h1>
        <p>Visibility OS provides independent research and measurement information about AI discovery, retrieval, citations and representation. These terms describe use of the public website and the current private reporting pilot.</p>
        <h2>Research and limitations</h2>
        <p>Research is provided for informational purposes. Evidence, interpretation and unknowns are distinguished where possible. Findings may change as sources, methods or products change. Visibility OS does not guarantee rankings, referrals, conversions, revenue or uninterrupted availability. Verify consequential decisions against original sources.</p>
        <h2>Private reporting pilot</h2>
        <p>The Google integration is presently an owner-operated reporting workflow, not an open registration service or a promise of commercial availability. Connect only Google properties that you are authorized to access, and use the minimum permissions required. Google services are governed by their own terms and policies.</p>
        <h2>Acceptable use</h2>
        <p>Do not attempt to bypass access controls, obtain unauthorized account data, interfere with service operation, misuse confidential material, or misrepresent the research. Keep credentials and private reports protected. Respect applicable laws, source licenses and third-party rights.</p>
        <h2>Privacy and control</h2>
        <p>The <Link href="/privacy-policy">privacy policy</Link> explains reporting data use, retention, export and deletion. The <Link href="/integrations/google">Google integration page</Link> describes how to disconnect. Revoking access may stop report updates without deleting already stored copies.</p>
        <h2>Availability and changes</h2>
        <p>Research and pilot reporting may be revised, suspended or discontinued. External APIs, quota restrictions, reporting delays and authorization changes can affect results. No paid reporting subscription or service-level guarantee is created by these terms. Nothing here limits rights that cannot be waived under applicable law.</p>
        <h2>Questions</h2>
        <p>For questions concerning the Google reporting pilot, use the developer support contact shown on the Google consent screen. Learn more about the project on the <Link href="/about">About page</Link>.</p>
      </article>
    </main>
  );
}
