# Toolzary v0.2.1

**Release type:** Patch release  
**Release date:** January 1, 2027  
**Focus:** Contact form delivery and clearer, service-accurate legal information.

## Highlights

### Formspree contact form integration

- Connected the Toolzary Contact form to Formspree.
- Configured the form to submit to `https://formspree.io/f/mqpbjjaw` using `method="POST"`.
- Confirmed that each submitted field has a meaningful `name` attribute: `name`, `email`, `topic`, and `message`.
- Added a subject field so incoming messages are easier to identify.
- Added a notice near the form explaining that submissions are processed by Formspree and linking to the Privacy Policy.

### Legal page revisions

- Rewrote the Privacy Policy to explain contact-form information, Formspree processing, browser-side tool processing, technical hosting logs, local theme storage, third-party services, and user privacy precautions.
- Rewrote the Cookie Policy to distinguish the site's theme preference in local storage from browser cookies and to explain third-party provider technologies.
- Clarified the Terms & Conditions, including acceptable use, tool-result verification, intellectual property, third-party services, availability, and limitations.
- Clarified the Disclaimer, including the informational purpose of tools, accuracy limitations, browser-side processing, and the need to verify important results.
- Updated legal-page revision dates to January 1, 2027.

### Contact information accuracy

- Removed the unsupported claim that support is monitored 24/7.
- Clarified that messages are reviewed when available and response times may vary.

## Privacy and service notes

- Contact form submissions are sent to Formspree so Toolzary can receive and respond to messages.
- Visitors should not submit passwords, payment details, government identifiers, or other sensitive information through the contact form.
- The site's theme preference is stored in browser local storage under `darkMode`; this is not a cookie.
- The PDF Merger continues to process selected files in the browser using the pdf-lib library delivered through jsDelivr.
- Third-party providers operate under their own terms and privacy policies.

## Upgrade notes

- No new npm dependency is required for this release.
- The contact form is still a standard HTML form and uses the configured Formspree endpoint.
- If the Formspree endpoint changes, update the form's `action` attribute in `src/pages/contact/index.html` and rebuild the site.
- Run `npm run check` and `npm run build` before deployment.

## Validation checklist

- Submit a test message through the live contact form and confirm that it appears in the configured Formspree account.
- Confirm that all four user fields are included in the submission.
- Check contact and legal pages on desktop and mobile.
- Verify that legal links work and that the contact notice links to the Privacy Policy.
- Run the project checks and rebuild generated pages before deploying.

## Important

This release documentation describes the website's currently identified behaviour and providers. It is not a guarantee of legal compliance. Review the policies against the actual hosting, Formspree account settings, and applicable legal requirements before relying on them as formal legal documents.
