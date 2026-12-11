import Link from 'next/link';
import { site } from '@/lib/config';

export const metadata = {
  title: "Google reporting integration",
  description: "How the private Visibility OS Google Search Console and Google Analytics reporting workflow works.",
  alternates: { canonical: `${site.url}/integrations/google` },
};

export default function Page() {
  return (
    <main className="shell">
      <article className="prose" style={{padding: '56px 0 32px', overflowWrap: 'anywhere'}}>
        <span className="eyebrow">First-party measurement</span>
        <h1>Google reporting integration</h1>
        <p className="notice">Current status: private owner-operated reporting pilot. There is no public Connect Google button or self-service account onboarding on this website.</p>
        <p className="lead">Visibility OS studies AI discovery. Its private Google reporting workflow helps the owner examine real search and website engagement alongside the public evidence record.</p>
        <h2>What it does</h2>
        <p>Google Search Console supplies search performance, while Google Analytics 4 supplies website traffic and engagement. A Google Apps Script bound to a dedicated private Google Sheet calls the official APIs with the owner's authorization. The reporting workbook holds rolling summaries and breakdowns, and can be analyzed by the owner through separately authorized tools. It does not automatically publish private data to Visibility OS.</p>
        <h2>Requested permissions</h2>
        <ul>
          <li><strong>Search Console read-only:</strong> retrieve verified property and search performance reports.</li>
          <li><strong>Analytics read-only:</strong> retrieve aggregate GA4 performance and events reports.</li>
          <li><strong>Current spreadsheet access:</strong> write and refresh the dedicated workbook, including sync logs.</li>
          <li><strong>External requests:</strong> call the Google reporting APIs from Apps Script.</li>
          <li><strong>Script management:</strong> create or remove the daily refresh triggers.</li>
        </ul>
        <p>The script does not need permission to change source analytics settings, submit indexing requests or access Google email.</p>
        <h2>Authorization and refresh</h2>
        <p>The owner authorizes the bound script from Google Apps Script. An initial manual run validates access and writes reports; daily triggers are installed following successful setup. The current schedule is Analytics between 7 and 8 AM and Search Console between 8 and 9 AM India time. API reporting delays, quotas and authorization expiry can affect freshness. A successful manual run does not establish that unattended updates will always succeed.</p>
        <h2>Disconnect or delete</h2>
        <p>In the bound Apps Script editor, open Triggers and remove the Analytics and Search Console scheduled refresh triggers. Revoke the application's access at <a href="https://myaccount.google.com/connections">Google Account connections</a>. Remove previously stored report rows, logs and copies if deletion is required. Any separate ChatGPT or other analysis connection must be managed independently. See the <Link href="/privacy-policy">privacy policy</Link> for details.</p>
        <h2>Scope and limitations</h2>
        <p>Reports show measured activity, not necessarily every visit or every customer outcome. Conversion measurement depends on correctly implemented and authorized event tracking. The public research website is not a Google OAuth client interface for outside users; future public or client-facing integrations will require their own documented authorization, controls and applicable Google verification.</p>
        <p><Link href="/privacy-policy">Privacy policy</Link> · <Link href="/terms-of-service">Terms of service</Link> · <Link href="/">Visibility OS home</Link></p>
      </article>
    </main>
  );
}
