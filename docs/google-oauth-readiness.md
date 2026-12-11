# Google OAuth readiness — owner review required

## Scope
Draft public documentation of the existing private Google Apps Script + Google Sheets reporting pilot. This change is not a website OAuth client, a multi-tenant integration, a verification submission or a new data-processing system. It contains no property identifiers, private metrics, personal contact addresses, spreadsheet URLs or tokens.

## Proposed branding values (only after approval and production URL checks)
- App name: Visibility OS (confirm that Google consent branding matches the pilot).
- Homepage: https://visibilityos.in/integrations/google (dedicated description of the actual integration; alternatively root homepage if accepted and clearly linked).
- Privacy policy: https://visibilityos.in/privacy-policy
- Terms: https://visibilityos.in/terms-of-service
- Authorized domain: visibilityos.in
- Support/developer email: owner-approved existing Cloud contact. Confirm a publicly accessible, monitored privacy contact before submitting verification; do not expose a personal address without permission.
- Logo: optional; leave unchanged.

## Before merge and publication
- Owner review: operator identity and contact, actual storage/access/retention, deletion procedure, consent for separate AI analysis, third-party terms and data controls. Confirm policy applies to actual practices, not just planned behavior.
- Confirm public site hosting/logging and any other data collection; revise disclosures if needed.
- Confirm restricted workbook sharing, no public export and no private reporting data entering automated publication.
- Confirm all requested OAuth scopes are necessary and accurately disclosed; review applicability of Google Limited Use, Workspace API policies, and downstream service data-use/training controls. Do not send data to external tools unless authorized and permitted.
- Build/type-check on isolated environment, verify each route, canonical, footer and sitemap, desktop/mobile. No production DB credentials needed for reviewing these static pages; existing dynamic build prerequisites may apply.
- Review preview before merge; no production deployment authorized by this draft.

## Google console and ongoing verification
- Check domain ownership in Search Console under the authorized account and confirm production links are accessible without authentication.
- Configure accurate branding and Data Access scopes; consult Google regarding owner-only versus External production use and applicable scope verification. Do not assume policy pages alone secure verification.
- Leave Testing until owner approves a publishing change. External Testing grants can expire after seven days; production removes that particular expiry, not other revocation/expiry risks. Consider a separate Personal mode project for owner-only operation if appropriate; do not migrate the working project without testing Apps Script compatibility.
- If verification is required, provide Google's requested explanation, demo and access/testing materials, using synthetic data where possible. Never disclose customer data or tokens.
- Reauthorize if necessary and manually test both GA4 and Search Console with the updated configuration. Verify both triggers and observe unattended successes on subsequent days. Monitor failures. Keep a rollback plan for the OAuth configuration.
- No claims of regulatory certification or verification until actually confirmed.

## Official references
- https://developers.google.com/terms/api-services-user-data-policy
- https://developers.google.com/workspace/workspace-api-user-data-developer-policy
- https://support.google.com/cloud/answer/13464321
- https://support.google.com/cloud/answer/13807376
- https://support.google.com/cloud/answer/13806988
- https://support.google.com/cloud/answer/13464323
- https://support.google.com/cloud/answer/13461325
