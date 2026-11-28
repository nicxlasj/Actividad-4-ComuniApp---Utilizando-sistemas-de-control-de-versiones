import { Routes, Route } from 'react-router-dom';
import ServicesPage from './pages/ServicesPage';
import LoginPage from './pages/LoginPage';
import ServiceView from './components/ServiceView';
import SignUpPage from './pages/SignUpPage';
import CreateServicePage from './pages/CreateServicePage';
function App() {
  return (
    <Routes>
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/" element={<LoginPage />} />
      <Route path="/service" element={<ServiceView />} />
      <Route path="/sign-up" element={<SignUpPage />} />
      <Route path="/save-service" element={<CreateServicePage />} />
    </Routes>
  );
}

export default App;
