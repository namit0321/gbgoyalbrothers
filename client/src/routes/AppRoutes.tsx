import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Quote from "../pages/Quote";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import OrderConfirmation from "../pages/OrderConfirmation";
import Policy from "../pages/Policy";
import { policies } from "@/lib/policies";
import ScrollToTop from "../components/layout/ScrollToTop";
import SeoSync from "../components/seo/SeoSync";

// The site's pages. Used by the browser router and by the build step that
// writes each page out as HTML for Google.
export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <SeoSync />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/category/:slug" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/success" element={<OrderConfirmation />} />
        {policies.map((policy) => (
          <Route key={policy.path} path={policy.path} element={<Policy />} />
        ))}
      </Routes>
    </>
  );
}
