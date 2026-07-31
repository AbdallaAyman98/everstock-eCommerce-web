import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/RegisterPage';
import { UnavailablePage } from '../pages/UnavailablePage';
import { CartPage } from '../pages/CartPage';
import { CheckOutPage } from '../pages/CheckOutPage';
import { RecipesPage } from '../pages/RecipesPage';
import { PaymentPage } from '../pages/PaymentPage';
import { OrdersPage } from '../pages/OrdersPage';
import { FAQsPage } from '../pages/FAQsPage';

import { useAuth } from '../context/AuthContext';

import 'react-toastify/dist/ReactToastify.css';
import '../styles/unavailable-page-style.css';

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/payment" element={<PaymentPage />} />

        <Route path="/cart" element={<CartPage />} />
        <Route path="/faqs" element={<FAQsPage />} />
        <Route path="/recipes" element={<RecipesPage />} />

        <Route
          path="/register"
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <RegisterPage />
            )
          }
        />

        <Route path="/profile" element={<UnavailablePage />} />
        <Route path="/checkout" element={<CheckOutPage />} />
        <Route path="/settings" element={<UnavailablePage />} />
        <Route path="/favorites" element={<UnavailablePage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/unavailable" element={<UnavailablePage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
    </>
  );
}

export default App;