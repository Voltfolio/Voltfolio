# Voltfolio

A money and investing site and app for teens. Expo SDK 58, React Native, TypeScript.

```bash
npm install
npm run web        # run the website locally
npm run web:build  # build the website into dist-web
npm run check      # types, lint, tests
npm run ios        # needs a Mac with Xcode
```

## The website

The site is static, plus one small function (`netlify/functions/api.mjs`) that sells Pro through Dodo Payments.

The live site is on Netlify and updates on every push to `main`. The free part works without any payment setup, and Pro says "not on sale yet".

**Sell Pro**

1. **Ask first.** Dodo's [acceptance policy](https://docs.dodopayments.com/miscellaneous/merchant-acceptance) limits investing and "wealth-building" courses. Email compliance@dodopayments.com and get a written yes before relying on it.
2. Create a [Dodo Payments](https://dodopayments.com) account and stay in **test mode**. Add two subscription products: $29.99 every 1 year and $4.99 every 1 month. Set the subscription period to 20 years, so they renew until cancelled. Copy both product IDs.
3. In Netlify, add these environment variables for deploy previews and branch deploys: `DODO_PAYMENTS_API_KEY` (starts `dodo_test_`), `DODO_PRODUCT_YEARLY`, `DODO_PRODUCT_MONTHLY` and `PRO_KEY_SECRET` (make one with `openssl rand -hex 32`, and never change the production one: that would break every key). Mark the key and the secret as secret. Never commit them.
4. Open the preview and buy Pro with a [test card](https://docs.dodopayments.com/miscellaneous/testing-process). Check unlock, Manage subscription and cancel.
5. Finish Dodo's identity, bank and website checks. The site needs a refund policy for this.
6. Make the same products in live mode, add the live key and IDs for production, and deploy.

Good to know: a test key is refused on the public site, because test cards are free. Buyers get a **Pro key** to unlock other browsers, because there are no accounts. If someone loses it, find their subscription in Dodo and rebuild the key with `makeKey`. Renewals on Indian cards and UPI take about two days to clear. Lesson text ships with the site, so a determined person could dig out Pro content. Website and phone app subscriptions are separate.

## Launch checklist (App Store)

1. **Join the Apple Developer Program** ($99 a year, must be 18+ or enrolled by a parent or company). A company account is the safer choice: see "Review risk".
2. **Check the name.** Search the App Store and the trademark database for "Voltfolio". To rename it, change `app.json`, `src/lib/config.ts`, `store/`, `site/` and the "Voltfolio" text in `src/app`.
3. **Host `site/`** (GitHub Pages works). Fill in your name, email and the date first.
4. **Fill in `src/lib/config.ts`** and the bundle ID in `app.json`. Run `npm run preflight` until it says "Ready to build."
5. **Create the app and both subscriptions** in App Store Connect using `store/listing.md`. Sign the Paid Apps agreement and add bank and tax details, or prices won't load.
6. **Build:** `npm i -g eas-cli && eas login && eas init`, then `npm run release:ios`. EAS builds in the cloud, so no Mac is needed, and sends the build to TestFlight.
7. **Test on a real iPhone** through TestFlight: buy, restore, cancel, airplane mode, large text, VoiceOver.
8. **Upload** `store/screenshots`, paste the review notes, submit.

## Review risk

Apple's guideline 3.2.1(viii) says apps used for trading or investing should come from the licensed institution providing the service. Voltfolio provides no such service, and the review notes say so. A reviewer could still ask, and a company account helps. Don't add real tickers, broker links or live prices without rethinking this.

## Keep it current

These facts change: IRA limits and the child investment income threshold (yearly), youth work rules, Trump Account rules, broker margin rules (phase-in ends October 2027), SPIVA numbers (yearly). They're in `src/data/courses.ts`, with links in `src/data/sources.ts`. Have someone qualified read the lessons before launch.

## Where things are

| Path | What |
|---|---|
| `src/data` | Courses, quizzes, glossary, scam messages, market history |
| `src/app` | Screens |
| `src/lib/sim.ts` | Practice market and order logic |
| `src/lib/purchases.tsx` | Subscriptions, through StoreKit and Play Billing |
| `scripts/shots.mjs` | Clicks through the app, checks for errors, makes store screenshots |

Subscription status is checked on the device with the store. For the phone apps there's no server to verify receipts, which is fine at this size.

Historical returns: Aswath Damodaran, NYU Stern, compiled by DataHub (CC BY 4.0). Fonts: Chakra Petch and Sora (SIL Open Font License).
