import { Outlet } from 'react-router-dom';
import { ToastProvider } from '../context/ToastContext';
import { CategoriesProvider } from '../context/CategoriesContext';
import Header from '../components/layout/Header';

export default function MainLayout() {
  return (
    <ToastProvider>
      <CategoriesProvider>
        <div className="app-shell">
          <Header />
          <main className="main-content">
            <div className="app-layout">
              <Outlet />
            </div>
          </main>
        </div>
      </CategoriesProvider>
    </ToastProvider>
  );
}
