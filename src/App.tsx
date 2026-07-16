import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { DashboardLayout } from './layouts/DashboardLayout'
import { LandingPage } from './pages/LandingPage'
import { OnboardingPage } from './pages/OnboardingPage'
import { PublicBookingPage } from './pages/booking/PublicBookingPage'
import { AvailabilityPage } from './pages/dashboard/AvailabilityPage'
import { BookingsPage } from './pages/dashboard/BookingsPage'
import { OverviewPage } from './pages/dashboard/OverviewPage'
import { ServicesPage } from './pages/dashboard/ServicesPage'
import { SettingsPage } from './pages/dashboard/SettingsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="bookings" element={<BookingsPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="availability" element={<AvailabilityPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="/book/:slug" element={<PublicBookingPage />} />
      </Routes>
    </BrowserRouter>
  )
}
