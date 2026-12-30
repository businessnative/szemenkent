import { ViewTransition } from "react";
import { CartDrawer } from "./CartDrawer";
import { CartToast } from "./CartToast";
import { CursorLabel } from "./CursorLabel";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { RevealObserver } from "./RevealObserver";

/** A weboldal kerete: fejléc, lábléc, kosárfiók. Az alkalmazás (/app) saját keretet használ. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#tartalom"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-paper"
      >
        Ugrás a tartalomra
      </a>
      <Header />
      <main id="tartalom" className="flex-1">
        <ViewTransition>{children}</ViewTransition>
      </main>
      <Footer />
      <CartDrawer />
      <CartToast />
      <RevealObserver />
      <CursorLabel />
    </>
  );
}
