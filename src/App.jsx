import React, { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider, useTranslate } from './i18n/index.jsx';
const MyDay = lazy(() => import('./screens/MyDay.jsx'));
const WaitingFor = lazy(() => import('./screens/WaitingFor.jsx'));
const Clients = lazy(() => import('./screens/Clients.jsx'));
const Client360 = lazy(() => import('./screens/Client360.jsx'));
const Onboarding = lazy(() => import('./screens/Onboarding.jsx'));
const NeedsAssessment = lazy(() => import('./screens/NeedsAssessment.jsx'));
const Pipeline = lazy(() => import('./screens/Pipeline.jsx'));
const Tenders = lazy(() => import('./screens/Tenders.jsx'));
const Quotes = lazy(() => import('./screens/Quotes.jsx'));
const Policies = lazy(() => import('./screens/Policies.jsx'));
const Renewals = lazy(() => import('./screens/Renewals.jsx'));
const Claims = lazy(() => import('./screens/Claims.jsx'));
const Complaints = lazy(() => import('./screens/Complaints.jsx'));
const Commission = lazy(() => import('./screens/Commission.jsx'));
const Offboarding = lazy(() => import('./screens/Offboarding.jsx'));
const Dashboards = lazy(() => import('./screens/Dashboards.jsx'));
const Admin = lazy(() => import('./screens/Admin.jsx'));
const Login = lazy(() => import('./screens/Login.jsx'));

// HashRouter works on any static host without server rewrites.
// Switch to BrowserRouter if your server serves index.html for every path.
function Loading() {
  const t = useTranslate();
  return <div className="p-8 text-[14px] text-muted">{t('Loading…')}</div>;
}

export default function App() {
  return (
    <LanguageProvider>
    <HashRouter>
      <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<MyDay />} />
        <Route path="/waiting" element={<WaitingFor />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/clients/360" element={<Client360 />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/needs-assessment" element={<NeedsAssessment />} />
        <Route path="/pipeline" element={<Pipeline />} />
        <Route path="/tenders" element={<Tenders />} />
        <Route path="/quotes" element={<Quotes />} />
        <Route path="/policies" element={<Policies />} />
        <Route path="/renewals" element={<Renewals />} />
        <Route path="/claims" element={<Claims />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/commission" element={<Commission />} />
        <Route path="/offboarding" element={<Offboarding />} />
        <Route path="/dashboards" element={<Dashboards />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
    </HashRouter>
    </LanguageProvider>
  );
}
