import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './supabaseClient';

// Pages
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Portfolio from './pages/Portfolio';
import Strategies from './pages/Strategies';
import StrategyDetail from './pages/StrategyDetail';
import History from './pages/History';
import Deposit from './pages/Deposit';
import Withdraw from './pages/Withdraw';
import SellCrypto from './pages/SellCrypto';
import Referral from './pages/Referral';
import Support from './pages/Support';
import Settings from './pages/Settings';
import AdminDashboard from './pages/AdminDashboard';
import TradeHistory from './pages/TradeHistory';
import Notifications from './pages/Notifications';
import Verify from './pages/Verify';
import Markets from './pages/Markets';
import FAQs from './pages/FAQs';
import Blog from './pages/Blog';

// Components
import DashboardLayout from './components/DashboardLayout';

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-main flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <Router>
      <Routes>
            <Route path="/" element={!session ? <Landing /> : <Navigate to="/dashboard" />} />
            <Route path="/markets" element={<Markets />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/blog" element={<Blog />} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={session ? <Dashboard session={session} /> : <Navigate to="/" />} />
            <Route path="/portfolio" element={session ? <Portfolio session={session} /> : <Navigate to="/" />} />
            <Route path="/strategies" element={session ? <Strategies session={session} /> : <Navigate to="/" />} />
            <Route path="/strategies/:id" element={session ? <StrategyDetail session={session} /> : <Navigate to="/" />} />
            <Route path="/history" element={session ? <History session={session} /> : <Navigate to="/" />} />
            <Route path="/deposit" element={session ? <Deposit session={session} /> : <Navigate to="/" />} />
            <Route path="/withdraw" element={session ? <Withdraw session={session} /> : <Navigate to="/" />} />
            <Route path="/sell" element={session ? <SellCrypto session={session} /> : <Navigate to="/" />} />
            <Route path="/referral" element={session ? <Referral session={session} /> : <Navigate to="/" />} />
            <Route path="/support" element={session ? <Support session={session} /> : <Navigate to="/" />} />
            <Route path="/settings" element={session ? <Settings session={session} /> : <Navigate to="/" />} />
            <Route path="/admin" element={session ? <AdminDashboard session={session} /> : <Navigate to="/" />} />
            <Route path="/trade-history" element={session ? <TradeHistory session={session} /> : <Navigate to="/" />} />
            <Route path="/notifications" element={session ? <Notifications session={session} /> : <Navigate to="/" />} />
            <Route path="/verify" element={session ? <Verify session={session} /> : <Navigate to="/" />} />
            
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Router>
  );
}
