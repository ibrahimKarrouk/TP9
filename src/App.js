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

  // load the initial leagues from the API once, when the app starts
  useEffect(() => {
    dispatch(fetchLeagues());
  }, [dispatch]);

  const path = location.pathname.replace(/\/+$/, '') || '/';
  const isPublicPage = PUBLIC_PATHS.includes(path);

  // at startup (and for any typed URL) anonymous visitors go to the login page
  if (!isAuthenticated && !isPublicPage) {
    return <Navigate to="/login" replace />;
  }

  // login and register have no navbar
  if (isPublicPage) {
    return <AppRoutes />;
  }

  return (
    <>
      <Navbar />
      <main className="app-container">
        <AppRoutes />
      </main>
    </>
  );
};

export default App;
