/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import MarketingStrategyPage from "./pages/MarketingStrategyPage";
import PerformanceAdsPage from "./pages/PerformanceAdsPage";
import ContentMarketingPage from "./pages/ContentMarketingPage";
import VideoProductionPage from "./pages/VideoProductionPage";
import FanpageManagementPage from "./pages/FanpageManagementPage";
import BrandIdentityPage from "./pages/BrandIdentityPage";
import AccountRecoveryPage from "./pages/AccountRecoveryPage";
import AgencyAccountsPage from "./pages/AgencyAccountsPage";
import AboutPage from "./pages/AboutPage";
import BookDemoPage from "./pages/BookDemoPage";
import ContactPage from "./pages/ContactPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import ChatWidget from "./components/ChatWidget";

// Admin Pages
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import PageBuilder from "./pages/admin/PageBuilder";
import ServicesManager from "./pages/admin/ServicesManager";
import MediaLibrary from "./pages/admin/MediaLibrary";
import MarketingSettings from "./pages/admin/MarketingSettings";
import AdminSettings from "./pages/admin/AdminSettings";
import BlogManager from "./pages/admin/BlogManager";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/marketing-strategy" element={<MarketingStrategyPage />} />
        <Route path="/services/performance-ads" element={<PerformanceAdsPage />} />
        <Route path="/services/content-marketing" element={<ContentMarketingPage />} />
        <Route path="/services/video-production" element={<VideoProductionPage />} />
        <Route path="/services/fanpage-management" element={<FanpageManagementPage />} />
        <Route path="/services/brand-identity" element={<BrandIdentityPage />} />
        <Route path="/services/account-recovery" element={<AccountRecoveryPage />} />
        <Route path="/services/agency-accounts" element={<AgencyAccountsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/book-demo" element={<BookDemoPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogPostPage />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="page-builder" element={<PageBuilder />} />
          <Route path="services" element={<ServicesManager />} />
          <Route path="blog" element={<BlogManager />} />
          <Route path="media" element={<MediaLibrary />} />
          <Route path="marketing" element={<MarketingSettings />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Routes>
      <ChatWidget />
    </Router>
  );
}
