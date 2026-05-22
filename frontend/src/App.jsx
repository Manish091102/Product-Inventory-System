import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import InventoryPage from './pages/InventoryPage';
import AddProductPage from './pages/AddProductPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<InventoryPage />} />
          <Route path="/add" element={<AddProductPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
