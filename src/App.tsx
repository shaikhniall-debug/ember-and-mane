import { MotionConfig } from 'framer-motion';
import { useCallback, useState } from 'react';
import { Cursor } from './components/Cursor';
import { Header } from './components/Header';
import { Preloader } from './components/Preloader';
import { ManeDivider } from './components/Primitives';
import { ReadyContext, useReducedMotion } from './lib/hooks';
import { useLenis } from './lib/scroll';
import { About } from './sections/About';
import { Booking } from './sections/Booking';
import { CareNote } from './sections/CareNote';
import { Explainer } from './sections/Explainer';
import { FAQ } from './sections/FAQ';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Journal } from './sections/Journal';
import { Preparing } from './sections/Preparing';
import { Process } from './sections/Process';
import { Services } from './sections/Services';
import { Testimonials } from './sections/Testimonials';

export default function App() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useLenis(!reduce);

  return (
    // reducedMotion="user": with the OS setting on, Framer drops transform
    // animations (rises, slides) and keeps the gentle opacity fades.
    <MotionConfig reducedMotion="user">
      <ReadyContext.Provider value={ready}>
        <a href="#main" className="skip-link eyebrow">
          Skip to content
        </a>
        <Preloader onDone={onReady} />
        <Cursor />
        <div className="grain" aria-hidden="true" />

        <Header />
        <main id="main" tabIndex={-1}>
          <Hero />
          <ManeDivider className="mt-4 md:mt-8" />
          <About />
          <Explainer />
          <Services />
          <Process />
          <Preparing />
          <ManeDivider className="pb-20 md:pb-28" />
          <Testimonials />
          <Journal />
          <ManeDivider />
          <FAQ />
          <CareNote />
          <Booking />
        </main>
        <Footer />
      </ReadyContext.Provider>
    </MotionConfig>
  );
}
