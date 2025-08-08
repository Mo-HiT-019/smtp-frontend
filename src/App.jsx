import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import SmtpView from './pages/SmtpView';
import LogsPage from './pages/LogsPage';
import Signin from './pages/Home';
import PrivateRoute from './components/PrivateRoute';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signin />} />
        <Route path="/dashboard" element={ <Dashboard /> } />
        <Route path="/smtp/:id" element={<SmtpView /> } />
        <Route path="/logs/:recordId" element={ <LogsPage />} />

      </Routes>
    </Router>
  );
}

export default App;
