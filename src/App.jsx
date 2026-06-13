import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/pcos/AuthContext';
import PCOSNavbar from './components/pcos/PCOSNavbar';
import LandingPage from './pages/pcos/LandingPage';
import PredictionPage from './pages/pcos/PredictionPage';
import ChatbotPage from './pages/pcos/ChatbotPage';
import CommunityPage from './pages/pcos/CommunityPage';
import LearnPage from './pages/pcos/LearnPage';
import AuthPage from './pages/pcos/AuthPage';
import './index.css';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <PCOSNavbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/predict" element={<PredictionPage />} />
          <Route path="/chat" element={<ChatbotPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

