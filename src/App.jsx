// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import MobileLayout from './components/MobileLayout/MobileLayout';
import Welcome from './pages/Welcome/Welcome';
import Login from './pages/Login/Login';
import CreateAccount from './pages/CreateAccount/CreateAccount';
import AccountSettings from './pages/AccountSettings/AccountSettings';

function App() {
  return (
    <Routes>
      <Route element={<MobileLayout />}>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/account-settings" element={<AccountSettings />} />
      </Route>
    </Routes>
  );
}

export default App;