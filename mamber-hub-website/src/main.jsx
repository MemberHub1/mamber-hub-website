import React from "react";
import { createRoot } from "react-dom/client";

import "./styles.css";
import "./app-theme.css";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import ContactUs from "./pages/ContactUs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import AboutUs from "./pages/AboutUs";
import TermsConditions from "./pages/TermsConditions";
import DeleteAccount from "./pages/DeleteAccount";
import Home from "./pages/Home";
import MamberHub from "./pages/MamberHub";
import SchoolManagement from "./pages/SchoolManagement";
import SchoolPrivacy from "./pages/SchoolPrivacy";
import QissabaazPolicy from "./pages/QissabaazPolicy";
import FoodPos from "./pages/FoodPos";
import DiagnosticLab from "./pages/DiagnosticLab";
import Gorento from "./pages/Gorento";
import Vanly from "./pages/Vanly";
import VanlyPolicy from "./pages/VanlyPolicy";
import GuidePage, { GuidesIndex } from "./pages/Guides";
import { PAGE_TITLES } from "./pageTitles";

// Sets the page title when the visitor moves to another page inside the app.
function RouteTitle() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
    if (PAGE_TITLES[path]) document.title = PAGE_TITLES[path];
  }, [pathname]);
  return null;
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <RouteTitle />
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/mamber-hub" element={<MamberHub />} />

      <Route path="/school-management" element={<SchoolManagement />} />

      <Route path="/school-management/privacy-policy" element={<SchoolPrivacy />} />

      <Route path="/qissabaaz" element={<Navigate to="/" replace />} />

      <Route path="/qissabaaz/privacy-policy" element={<QissabaazPolicy kind="privacy" />} />

      <Route path="/qissabaaz/terms" element={<QissabaazPolicy kind="terms" />} />

      <Route path="/qissabaaz/child-safety" element={<QissabaazPolicy kind="child-safety" />} />

      <Route path="/qissabaaz/delete-account" element={<QissabaazPolicy kind="delete" />} />

      <Route path="/food-pos" element={<FoodPos />} />

      <Route path="/diagnostic-lab" element={<DiagnosticLab />} />

      <Route path="/pick-drop-manager" element={<Navigate to="/vanly" replace />} />

      <Route path="/gorento" element={<Gorento />} />

      <Route path="/vanly" element={<Vanly />} />

      <Route path="/vanly/privacy" element={<VanlyPolicy kind="privacy" />} />

      <Route path="/vanly/delete-account" element={<VanlyPolicy kind="delete" />} />

      <Route path="/guides" element={<GuidesIndex />} />

      <Route path="/guides/:slug" element={<GuidePage />} />

      <Route path="/contact" element={<ContactUs />} />

      <Route path="/privacy-policy" element={<PrivacyPolicy />} />

      <Route path="/about" element={<AboutUs />} />

      <Route path="/terms" element={<TermsConditions />} />

      <Route path="/delete-account" element={<DeleteAccount />} />

      <Route path="*" element={<Home />} />
    </Routes>
  </BrowserRouter>
);