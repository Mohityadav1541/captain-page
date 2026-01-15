import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import CaptainLogin from './components/CaptainLogin';
import TableGrid from './components/TableGrid';
import CaptainOrderPage from './components/CaptainOrderPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/captain/login" replace />} />
        <Route path="/captain/login" element={<CaptainLogin />} />
        <Route path="/captain/tables" element={<TableGrid />} />
        <Route path="/captain/order/:tableNo" element={<CaptainOrderPage />} />
        <Route path="*" element={<Navigate to="/captain/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
