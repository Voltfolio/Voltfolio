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

The site is static, plus one small function (`netlify/functions/api.mjs`) that sells Pro through Stripe.

**Publish it (about 30 minutes)**

1. In [Stripe](https://dashboard.stripe.com), start in **test mode**. Create a product "Voltfolio Pro" with two recurring prices: $29.99 yearly and $4.99 monthly. Copy both price IDs. Under Settings > Billing > Customer portal, turn on cancelling. You must be 18+ or have a parent hold the account.
2. Create a free [Netlify](https://www.netlify.com) account, then in this folder run:
   ```bash
   npm install
   npx netlify-cli login
   npx netlify-cli init          # choose "create & configure a new project"
   npx netlify-cli deploy --build --prod
   ```
   The site is live now, with the free part working and Pro marked "not on sale yet".
3. In Netlify, under Project configuration > Environment variables, add `STRIPE_SECRET_KEY`, `STRIPE_PRICE_YEARLY`, `STRIPE_PRICE_MONTHLY` and `PRO_KEY_SECRET` (make one with `openssl rand -hex 32`, and never change it: that would break every key). Mark the secrets as secret, then deploy again.
4. Buy Pro with Stripe's test card `4242 4242 4242 4242`. Check unlock, Manage subscription and cancel.
5. Fill in `supportEmail` in `src/lib/config.ts`, so buyers can reach you, and check the terms and privacy pages.
6. Switch Stripe to live mode, replace the key and both price IDs, and deploy again.

Good to know: buyers get a **Pro key** to unlock other browsers, because there are no accounts. If someone loses it, find their subscription in Stripe and rebuild the key with `makeKey`. Lesson text ships with the site, so a determined person could dig out Pro content. Website and phone app subscriptions are separate. Sales tax rules vary: look at Stripe Tax before selling widely.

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
