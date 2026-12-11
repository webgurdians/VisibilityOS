import Link from 'next/link';
import { site } from '@/lib/config';

export const metadata = {
  title: "Privacy policy",
  description: "How Visibility OS handles website information, private Google reporting data, access, retention and deletion.",
  alternates: { canonical: `${site.url}/privacy-policy` },
};

export default function Page() {
  return (
    <main className="shell">
      <article className="prose" style={{padding: '56px 0 32px', overflowWrap: 'anywhere'}}>
        <span className="eyebrow">Data and privacy</span>
        <h1>Privacy policy</h1>
        <p className="notice">This policy describes the current owner-operated Google reporting pilot. Visibility OS is not currently offering public self-service Google account connections.</p>
        <h2>Who operates Visibility OS</h2>
        <p>Visibility OS is an independent AI discovery research and measurement project created by <Link href="/people/neel-sen">Neel Sen</Link>. See <Link href="/about">About Visibility OS</Link> for its purpose and the <Link href="/integrations/google">Google integration page</Link> for the current reporting workflow.</p>
        <h2>Public website and research</h2>
        <p>When visiting the public website, hosting and infrastructure providers may process ordinary request and diagnostic information such as IP addresses, browser information and requested URLs to serve and protect the site. Public research and private account reporting are separate activities. Do not send confidential records through public research channels.</p>
        <h2>Google data accessed</h2>
        <p>With the account owner's authorization, the private reporting script reads Google Search Console property identifiers and search performance (queries, pages, countries, devices, clicks, impressions, click-through rate and average position). It reads Google Analytics 4 property identifiers and aggregate traffic reports (dates, acquisition sources, landing pages, countries, devices, users, sessions, engagement, views and event counts).</p>
        <p>These reports can contain URLs, search terms or event information that may be sensitive. The reporting pilot is intended for aggregate website measurement, not collection of personal customer records. It does not request Gmail, contacts, advertising account management or permission to edit Search Console or Analytics settings.</p>
        <h2>Purpose and processing</h2>
        <p>The authorized owner uses Google Apps Script to retrieve performance data and write it into a dedicated Google Sheets workbook for reporting and analysis. The source permissions are read-only; the spreadsheet permission allows report updates, and script permissions support requests to Google APIs and scheduled runs. The public website does not currently receive the workbook contents or host this account authorization flow.</p>
        <p>At the owner's direction, the owner may use a separately authorized ChatGPT Google Drive connection to analyze the private reports. This is a separate service and permission relationship, not an automatic transfer by the public website. Use of private reports in an external analysis service must be specifically authorized, consistent with applicable Google policies and subject to that service's privacy and data controls. Private Google data must not be used for unrelated purposes or generalized model training through this integration.</p>
        <h2>Access, disclosure and protection</h2>
        <p>Access to the reporting workbook is governed by Google account and Drive sharing permissions. The pilot is intended for the owner and explicitly authorized collaborators only. Google data is not intended for sale, advertising targeting, or automated publication in the public research corpus. Any permitted disclosure must be limited to the authorized reporting purpose, security, or applicable legal requirements. Public research must not expose private account data without separate permission and an applicable policy basis.</p>
        <p>Keep workbook sharing restricted, protect the Google account, and review connected application access. The project does not claim independent security certification or guarantee that any system is immune to unauthorized access.</p>
        <h2>Retention, export and deletion</h2>
        <p>The reporting workflow refreshes rolling reports in the workbook. Older rows in refreshed report tabs are replaced; configuration and synchronization logs can persist. Copies, exports, version history, Trash and any separately authorized analysis service can retain information independently. There is no verified fixed automatic deletion schedule for all such copies.</p>
        <p>The owner can export reports using Google Sheets. To stop collection, remove the script's scheduled triggers and revoke the application's Google access in <a href="https://myaccount.google.com/connections">Google Account connections</a>. Revocation does not erase existing reports. Delete the relevant report data, logs and copies from Drive, including Trash where appropriate, and manage separate connected-app access, retained chats and files through the relevant service's controls.</p>
        <h2>Contact and requests</h2>
        <p>For access, correction, export, deletion or a privacy concern about the private reporting pilot, contact the developer through the support email displayed on the Google authorization screen. Do not include private analytics data, passwords or tokens in public messages. The account owner can also manage authorization and workbook data directly as described above.</p>
        <h2>Google policy</h2>
        <p>Visibility OS's use of information received from Google APIs must adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including applicable Limited Use requirements. Public or multi-user account connections are not offered until the applicable privacy, consent and verification requirements have been addressed.</p>
        <p><Link href="/terms-of-service">Terms of service</Link> · <Link href="/integrations/google">Google integration</Link></p>
      </article>
    </main>
  );
}
