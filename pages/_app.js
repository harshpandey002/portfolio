import { AnimatePresence } from 'framer-motion';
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
      <News />
      <Component {...pageProps} key={router.route} />
    </AnimatePresence>
  );
}

export default MyApp;
