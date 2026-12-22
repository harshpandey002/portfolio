import { AnimatePresence } from 'framer-motion';
import Script from 'next/script';
import { useEffect } from 'react';
import '@/styles/globals.css';
import '@/styles/typography.css';
import '@/styles/code.css';
import News from '@/components/News';
import { startAnalytics } from '@/helper/analytics';

function MyApp({ Component, pageProps, router }) {
  useEffect(() => {
    startAnalytics();
  }, []);

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => window.scrollTo(0, 0)}>
      <Script
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}`}
      />

      <Script id="google-analytics" strategy="lazyOnload">
        {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}', {
        page_path: window.location.pathname,
        });
    `}
      </Script>
      <News />
      <Component {...pageProps} key={router.route} />
    </AnimatePresence>
  );
}

export default MyApp;
