import React, { useState } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { Frame, Navigation, TopBar, Toast } from '@shopify/polaris'
import {
  HomeIcon,
  SettingsIcon,
  CustomersIcon,
  OrdersIcon,
  AppsIcon,
  AnalyticsIcon
} from '@shopify/polaris-icons'

// Import page components
import PointsAndTiers from './pages/PointsAndTiers'
import Settings from './pages/Settings'
import WidgetsIntegration from './pages/WidgetsIntegration'
import RulesPromotions from './pages/RulesPromotions'
import Customers from './pages/Customers'
import Transactions from './pages/Transactions'

function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileNavigationActive, setMobileNavigationActive] = useState(false)

  const toggleMobileNavigationActive = () =>
    setMobileNavigationActive(!mobileNavigationActive)

  const navigationMarkup = (
    <Navigation location={location.pathname}>
      <Navigation.Section
        items={[
          {
            url: '/points-tiers',
            label: 'Points & Tiers',
            icon: HomeIcon,
            selected: location.pathname === '/points-tiers',
            onClick: () => navigate('/points-tiers')
          },
          {
            url: '/settings',
            label: 'Settings',
            icon: SettingsIcon,
            selected: location.pathname === '/settings',
            onClick: () => navigate('/settings')
          },
          {
            url: '/widgets',
            label: 'Widgets & Integration',
            icon: AppsIcon,
            selected: location.pathname === '/widgets',
            onClick: () => navigate('/widgets')
          },
          {
            url: '/rules-promotions',
            label: 'Rules & Promotions',
            icon: OrdersIcon,
            selected: location.pathname === '/rules-promotions',
            onClick: () => navigate('/rules-promotions')
          },
          {
            url: '/customers',
            label: 'Customers',
            icon: CustomersIcon,
            selected: location.pathname === '/customers',
            onClick: () => navigate('/customers')
          },
          {
            url: '/transactions',
            label: 'Transactions',
            icon: AnalyticsIcon,
            selected: location.pathname === '/transactions',
            onClick: () => navigate('/transactions')
          }
        ]}
      />
    </Navigation>
  )

  const topBarMarkup = (
    <TopBar
      showNavigationToggle
      onNavigationToggle={toggleMobileNavigationActive}
    />
  )

  return (
    <Frame
      topBar={topBarMarkup}
      navigation={navigationMarkup}
      showMobileNavigation={mobileNavigationActive}
      onNavigationDismiss={toggleMobileNavigationActive}
    >
      <Routes>
        <Route path="/" element={<PointsAndTiers />} />
        <Route path="/points-tiers" element={<PointsAndTiers />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/widgets" element={<WidgetsIntegration />} />
        <Route path="/rules-promotions" element={<RulesPromotions />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/transactions" element={<Transactions />} />
      </Routes>
    </Frame>
  )
}

export default App