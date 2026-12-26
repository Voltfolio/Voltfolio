import { Platform } from 'react-native';

/** Everything you need to change before release. `npm run preflight` checks these. */
export const CONFIG = {
  appName: 'Voltfolio',
  company: 'YOUR NAME OR COMPANY',
  supportEmail: 'contactvoltfolio@gmail.com',
  privacyUrl: 'https://example.com/privacy.html',
  // Apple's standard license covers iOS. Android uses your own page.
  termsUrl: Platform.OS === 'ios' ? 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/' : 'https://example.com/terms.html',
  products: { yearly: 'voltfolio_pro_yearly', monthly: 'voltfolio_pro_monthly' },
};
export const hasContact = !CONFIG.supportEmail.endsWith('@example.com');
