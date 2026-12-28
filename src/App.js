import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import './App.css';
import { fetchLeagues } from './actions/leagueActions';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';
import { selectIsAuthenticated } from './selectors';

const PUBLIC_PATHS = ['/login', '/register'];

const App = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const isAuthenticated = useSelector(selectIsAuthenticated);

  useEffect(() => {
    dispatch(fetchLeagues());
  }, [dispatch]);

  const path = location.pathname.replace(/\/+$/, '') || '/';
  const isPublicPage = PUBLIC_PATHS.includes(path);

  if (!isAuthenticated && !isPublicPage) {
    return <Navigate to="/login" replace />;
  }

  if (isPublicPage) {
    return (
      <main className="auth-layout">
        <aside className="poster" aria-label="FIFA Manager">
          <div className="poster-title">FIFA<br /><span>Manager</span></div>
          <svg viewBox="0 0 600 440" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="2" opacity=".48">
              <path d="M-20 50H620M130 50V220H470V50M223 50V112H377V50M250 50V25H350V50M-30 435H640" />
              <path d="M226 220a89 89 0 0 0 148 0M199 435a101 101 0 0 1 202 0" />
              <circle cx="300" cy="171" r="3" fill="currentColor" />
            </g>
            <g fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round">
              <path d="M117 275l24 24m0-24-24 24M262 166l24 24m0-24-24 24M380 225l24 24m0-24-24 24M462 358l24 24m0-24-24 24" />
            </g>
            <g fill="none" stroke="#c0ff54" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
              <path className="play" strokeDasharray="10 14" d="M249 364Q107 354 67 216Q69 116 208 132L327 53" />
              <path d="M296 53l34-2-10 31" />
              <circle cx="67" cy="216" r="18" fill="#073c32" />
              <circle cx="208" cy="132" r="18" fill="#073c32" />
              <circle cx="249" cy="364" r="18" fill="#c0ff54" />
              <circle cx="510" cy="179" r="18" />
            </g>
          </svg>
        </aside>
        <AppRoutes />
      </main>
    );
  }

  return (
    <>
      <Navbar />
      <main className="app-container" key={path}>
        <AppRoutes />
      </main>
    </>
  );
};

export default App;
