import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import "./i18n/config";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Auth pages
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import VerifyEmail from "./pages/auth/VerifyEmail";
import ForgotPassword from "./pages/auth/ForgotPassword";

// Restaurant pages
import RestaurantDashboard from "./pages/restaurant/Dashboard";
import RestaurantProfile from "./pages/restaurant/Profile";
import CreateDonation from "./pages/restaurant/CreateDonation";
import DonationHistory from "./pages/restaurant/DonationHistory";
import DonationDetails from "./pages/restaurant/DonationDetails";
import RestaurantAnalytics from "./pages/restaurant/Analytics";

// NGO pages
import NGODashboard from "./pages/ngo/Dashboard";
import NGOProfile from "./pages/ngo/Profile";
import BrowseDonations from "./pages/ngo/BrowseDonations";
import NGODonationDetails from "./pages/ngo/DonationDetails";
import RequestHistory from "./pages/ngo/RequestHistory";
import RequestDetails from "./pages/ngo/RequestDetails";
import MapView from "./pages/ngo/MapView";
import NGOAnalytics from "./pages/ngo/Analytics";

// Shared pages
import Notifications from "./pages/shared/Notifications";
import Settings from "./pages/shared/Settings";
import Feedback from "./pages/shared/Feedback";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            
            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
          
          {/* Restaurant Routes */}
          <Route path="/restaurant/dashboard" element={<RestaurantDashboard />} />
          <Route path="/restaurant/profile" element={<RestaurantProfile />} />
          <Route path="/restaurant/donate" element={<CreateDonation />} />
          <Route path="/restaurant/donations" element={<DonationHistory />} />
          <Route path="/restaurant/donations/:id" element={<DonationDetails />} />
          <Route path="/restaurant/analytics" element={<RestaurantAnalytics />} />
          
          {/* NGO Routes */}
          <Route path="/ngo/dashboard" element={<NGODashboard />} />
          <Route path="/ngo/profile" element={<NGOProfile />} />
          <Route path="/ngo/browse" element={<BrowseDonations />} />
          <Route path="/ngo/browse/:id" element={<NGODonationDetails />} />
          <Route path="/ngo/requests" element={<RequestHistory />} />
          <Route path="/ngo/requests/:id" element={<RequestDetails />} />
          <Route path="/ngo/map" element={<MapView />} />
          <Route path="/ngo/analytics" element={<NGOAnalytics />} />
          
          {/* Shared Routes */}
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/feedback/:type/:id" element={<Feedback />} />
          
          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
