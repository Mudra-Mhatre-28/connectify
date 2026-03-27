import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/landing';
import Authentication from './pages/authentication';
import VideoMeet from './pages/videoMeet';
import './index.css';
import HomeComponent from './pages/home';
import History from './pages/history';
import { AuthProvider } from './context/AuthContext';



function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <AuthProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<Authentication />} />
        <Route path="/home" element={<HomeComponent />} />
        <Route path="/history" element={<History />} />
        <Route path="/:url" element={<VideoMeet />} />
      </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
