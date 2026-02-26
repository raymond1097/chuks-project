import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import Home from "./pages/Home";
import ExplorePage from "./components/ExplorePage.jsx";
import MyOrders from "./components/MyOrders.jsx";
import NotFound from "./pages/NotFound";
import { CartProvider } from "./components/CartContext.jsx";
import WelcomeSection from "./components/WelcomeSection.jsx";
import LoginPage from "./components/LoginPage.jsx";
import { useLocation, Outlet } from "react-router-dom";
import SignUpPage from "./components/SignUpPage.jsx";

// Layout Component
const Layout = () => {
  const location = useLocation();
  const showNavBar =
    location.pathname !== "/welcome" &&
    location.pathname !== "/login" &&
    location.pathname !== "/signUp";

  return (
    <>
      {showNavBar && <NavBar />}
      <main>
        <Outlet />
      </main>
    </>
  );
};

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/welcome" element={<WelcomeSection />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/orders" element={<MyOrders />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;