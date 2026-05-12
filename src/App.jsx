import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { devotionalDays } from './data/devotionalDays';
import { LanguageProvider } from './context/LanguageContext';

// Components
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DevotionalList from './pages/DevotionalList';
import DevotionalDetail from './pages/DevotionalDetail';
import Prayers from './pages/Prayers';
import Journal from './pages/Journal';
import Progress from './pages/Progress';
import Community from './pages/Community';

function App() {
  const [userEmail, setUserEmail] = useLocalStorage('app_user_email', '');

  // Validation
  useEffect(() => {
    if (devotionalDays.length !== 365) {
      console.error(`ERRO CRÍTICO: A base de dados tem ${devotionalDays.length} dias ao invés de exatamente 365.`);
    } else {
      console.log('Sucesso: Base de dados validada com exatamente 365 dias.');
    }
  }, []);

  return (
    <LanguageProvider>
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={!userEmail ? <Login onLogin={setUserEmail} /> : <Navigate to="/" />} 
        />
        
        {/* Protected Routes inside Layout */}
        <Route element={userEmail ? <Layout /> : <Navigate to="/login" />}>
          <Route path="/" element={<Dashboard userEmail={userEmail} />} />
          <Route path="/devocional" element={<DevotionalList />} />
          <Route path="/devocional/:day" element={<DevotionalDetail />} />
          <Route path="/oracoes" element={<Prayers />} />
          <Route path="/diario" element={<Journal />} />
          <Route path="/progresso" element={<Progress />} />
          <Route path="/comunidade" element={<Community />} />
        </Route>
      </Routes>
    </Router>
    </LanguageProvider>
  );
}

export default App;
