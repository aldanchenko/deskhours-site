// The app's "Terms of Use" link points to Apple's Standard EULA; this page
// says so and adds the subscription terms App Review expects to find.

const EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

export default c => ({
  title: 'Terms of Use — Desk Hours',
  description: 'The terms of use for Desk Hours: Apple’s Standard EULA, and how the Desk Hours Pro subscription and one-time purchase work.',
  lastmod: '2026-11-25',
  body: `
<section class="page-header">
  <div class="container">
    <h1>Terms of Use</h1>
    <p>Last updated: November 25, 2026</p>
  </div>
</section>

<div class="page-content prose">

  <h2>License</h2>
  <p>Desk Hours is licensed to you under <a href="${EULA}" rel="noopener">Apple’s Standard Licensed Application End User License Agreement</a>. By downloading or using the app you agree to it.</p>

  <h2>Free and Pro</h2>
  <ul>
    <li>Desk Hours can be used for free: the timer, goals and reminders, the last 30 days of history, widgets and backups.</li>
    <li>Desk Hours Pro unlocks more. It is available as an auto-renewable <strong>yearly subscription</strong>, which may start with a free trial, or as a <strong>one-time purchase</strong> that does not renew.</li>
    <li>One subscription or purchase covers Desk Hours on every device signed in to the same Apple Account.</li>
  </ul>

  <h2>Subscriptions</h2>
  <ul>
    <li>Payment is charged to your Apple Account when you confirm the purchase, or when a free trial ends.</li>
    <li>The subscription renews automatically for another year unless it is cancelled at least 24 hours before the end of the current period. The renewal is charged within the 24 hours before the period ends.</li>
    <li>You can manage or cancel it in your Apple Account’s subscriptions, or from Desk Hours → Settings → Desk Hours Pro → Manage Subscription. Cancelling stops the next renewal; Pro stays on until the end of the period you paid for.</li>
    <li>If you cancel during a free trial, you are not charged. Any unused part of a free trial ends when you buy a subscription or the one-time purchase.</li>
    <li>Refunds are handled by Apple under its own policies.</li>
  </ul>

  <h2>Your data</h2>
  <p>Your work data stays on your device and, if you turn on iCloud Sync, in your own iCloud. See the <a href="${c.privacy}">Privacy Policy</a>.</p>

  <h2>Contact</h2>
  <p>For questions about these terms, write to ${c.email}.</p>

</div>
`,
});
