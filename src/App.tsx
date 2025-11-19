import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LoginForm from './features/auth/components/LoginForm';
import OTPVerification from './features/auth/components/OTPVerification';
import Dashboard from './pages/Dashboard';
import TestStart from './pages/TestStart';
import TestRunner from './pages/TestRunner';
import ResultPage from './pages/ResultPage';
import HistoryPage from "./pages/HistoryPage";
import HistoryDetails from "./pages/HistoryDetails";
import ProfilePage from "./pages/ProfilePage";
import ProfileEditPage from "./features/profile/ProfileEditPage";

export default function App(){
  return (
    <Routes>
      <Route path='/' element={<LoginForm/>} />
      <Route path='/auth/verify' element={<OTPVerification/>} />
      <Route path='/dashboard' element={<Dashboard/>} />
      <Route path='/test/:id' element={<TestStart/>} />
      <Route path='/test/:id/start' element={<TestRunner/>} />
      <Route path='/test/:id/result' element={<ResultPage/>} />
      <Route path="/history" element={<HistoryPage />} />
      <Route path="/history/:id" element={<HistoryDetails />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/profile/edit" element={<ProfileEditPage />} />

    </Routes>
  );
}
