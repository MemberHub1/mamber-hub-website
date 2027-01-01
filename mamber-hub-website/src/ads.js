// Google AdSense settings. Ads are OFF until all three are done:
//   1. Google has approved mamberdigitalsolutions.com in AdSense,
//   2. an ad unit has been made there (Ads -> By ad unit -> Display) and its number is in ADS_SLOT,
//   3. ADS_ENABLED is true.
// Ads are shown only on the guide articles (src/pages/Guides.jsx), never on the product pages,
// where another company's ad could take a buyer away, and never in the school app.
// Keep "Auto ads" switched off in AdSense, or Google may place ads on other pages too.
// ADS_CLIENT must match public/ads.txt and the google-adsense-account tag in index.html.
export const ADS_CLIENT = "ca-pub-3939839867097511";
export const ADS_SLOT = "";
export const ADS_ENABLED = false;
