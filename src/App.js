// step1_6 / step1_7
import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';

const App = () => {
  const location = useLocation();
  const hideNavbar = ['/login', '/register'].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}
      <div className="container">
        <AppRoutes />
      </div>
    </>
  );
};

export default App;
