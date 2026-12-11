import Script from "next/script";

/** GA4 + GTM. Kosongkan env = tidak ada script sama sekali (dev & build tetap bersih). */
const GA = process.env.NEXT_PUBLIC_GA_ID;

export function Analytics() {
  if (!GA) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA}');`}
      </Script>
    </>
  );
}
