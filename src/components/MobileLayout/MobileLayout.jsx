// src/components/MobileLayout/MobileLayout.jsx
import { Outlet } from 'react-router-dom';
import './MobileLayout.css';

function MobileLayout() {
  return (
    <div className="page-wrapper">
      <div className="mobile-container">
        <Outlet />
      </div>
    </div>
  );
}

export default MobileLayout;