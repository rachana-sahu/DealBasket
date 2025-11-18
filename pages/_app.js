import "../styles/globals.css";
import { SessionProvider } from "next-auth/react";
import { AnimatePresence } from "framer-motion";

export default function MyApp({ Component, pageProps }) {
  return (
    <SessionProvider session={pageProps.session}>
      <AnimatePresence mode="wait">
        <Component {...pageProps} />
      </AnimatePresence>
    </SessionProvider>
  );
}
