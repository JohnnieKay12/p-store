
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Home from './pages/Home';
import Berberine from './pages/Berberine';
import SteeringLock from './pages/SteeringLock';
import ThankYou from './pages/ThankYou';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* Berberine Product Page */}
        <Route path="/berberine" element={<Berberine />} />
        <Route path="/berberine/" element={<Berberine />} />

        {/* Steering Lock Product Page */}
        <Route path="/steering-lock" element={<SteeringLock />} />
        <Route path="/steering-lock/" element={<SteeringLock />} />

        {/* Order Confirmation */}
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/thank-you/" element={<ThankYou />} />

        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
