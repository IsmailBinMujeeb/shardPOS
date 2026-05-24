import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landingPage";
import PricingPage from "./pages/pricingPage";
import { AboutPage } from "./pages/aboutPage";
import LoginPage from "./pages/auth/loginPage";
import RegisterPage from "./pages/auth/registerPage";
import AnalyticsPage from "./pages/dashboard/analyticsPage";
import MenuPage from "./pages/dashboard/menuPage";
import OrdersPage from "./pages/dashboard/ordersPage";
import InventoryPage from "./pages/dashboard/inventoryPage";
import SettingsPage from "./pages/dashboard/settingsPage";
import CashierPage from "./pages/cashier";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/overview" element={<AnalyticsPage />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/orders" element={<OrdersPage />} />
      <Route path="/inventory" element={<InventoryPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/cashier" element={<CashierPage />} />
    </Routes>
  );
}

export default App;
