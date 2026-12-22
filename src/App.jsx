import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { ScrollToTop } from './components/ui.jsx';

import Home from './pages/Home.jsx';
import Flights from './pages/Flights.jsx';
import Terminals from './pages/Terminals.jsx';
import TerminalDetail from './pages/TerminalDetail.jsx';
import Parking from './pages/Parking.jsx';
import Shops from './pages/Shops.jsx';
import ShopDetail from './pages/ShopDetail.jsx';
import Lounges from './pages/Lounges.jsx';
import Transport from './pages/Transport.jsx';
import Accessibility from './pages/Accessibility.jsx';
import Security from './pages/Security.jsx';
import MapPage from './pages/MapPage.jsx';
import Newsroom from './pages/Newsroom.jsx';
import Article from './pages/Article.jsx';
import Careers from './pages/Careers.jsx';
import Plan from './pages/Plan.jsx';
import Help from './pages/Help.jsx';
import NotFound from './pages/NotFound.jsx';

function ScrollReset() {
  const { pathname } = useLocation();
  return <ScrollToTop key={pathname} />;
}

export default function App() {
  return (
    <Layout>
      <ScrollReset />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/terminals" element={<Terminals />} />
        <Route path="/terminals/:id" element={<TerminalDetail />} />
        <Route path="/parking" element={<Parking />} />
        <Route path="/shops" element={<Shops />} />
        <Route path="/shops/:id" element={<ShopDetail />} />
        <Route path="/lounges" element={<Lounges />} />
        <Route path="/transport" element={<Transport />} />
        <Route path="/accessibility" element={<Accessibility />} />
        <Route path="/security" element={<Security />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/newsroom" element={<Newsroom />} />
        <Route path="/newsroom/:slug" element={<Article />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/plan" element={<Plan />} />
        <Route path="/help" element={<Help />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
