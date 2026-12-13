import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import TrustBar from "./components/Trustbar.jsx";
import FeaturedCollections from "./components/FeaturedCollection.jsx";
import BrandStory from "./components/BrandStory.jsx";
import BusinessWithUs from "./components/BusinessWithUs.jsx";
import Footer from "./components/Footer.jsx";
import ShippingPolicy from "./pages/ShippingPolicy.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import AllProducts from "./pages/AllProducts.jsx";
import Premiumcollection from "./components/Premiumcollection.jsx";

function Home() {
  return (
    <>

      <Hero />
      <TrustBar />
      <FeaturedCollections />
      <BrandStory />
      <BusinessWithUs />


    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <ScrollToTop />
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />
        <Route
          path="/shipping-policy"
          element={<ShippingPolicy />}
        />
        <Route
          path="/product/:slug"
          element={<ProductDetails />}
        />
        <Route
          path="/products"
          element={<AllProducts />}
        />
        <Route
          path="/premium-collection"
          element={<Premiumcollection />}
        />

      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;