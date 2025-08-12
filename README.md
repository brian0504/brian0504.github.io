# Shopify Loyalty Program Admin Interface

A comprehensive admin interface for managing loyalty programs on Shopify, built with React and Shopify Polaris components.

## Features

### 1. Points & Tiers Rules Formation
Your engine configuration page where admins set how customers earn and how tiers behave:

- **Base Earn Rate**
  - Points per dollar spent or percentage of spend
  - Include/exclude taxes, shipping, discounts
- **Tier Structure**
  - Configurable number of tiers (Bronze, Silver, Gold, VIP)
  - Tier criteria: lifetime spend, points earned, order count, or custom metrics
  - Earn rate multiplier per tier
  - Auto perks per tier (discounts, free shipping, bonus points)
- **Redemption Rate**
  - Dollar value per point with minimum thresholds
  - Configurable increment steps
- **Expiry Rules**
  - Rolling or fixed calendar expiry periods
- **Promotional Multipliers**
  - Temporary double/triple points campaigns
  - Date range picker for promotions

### 2. Settings
Global configuration and operational controls:

- **Program Control**
  - Program on/off toggle
  - Program name and description (customer-facing)
- **Currency Settings**
  - Base currency with multi-currency support
  - Automatic or manual conversion rates
- **Channels**
  - Apply to Online Store, POS, Draft Orders, etc.
  - Order source rules for subscriptions and preorders
- **Exclusions**
  - Products/Collections excluded from earning/redemption
- **Stacking Rules**
  - Configure point stacking with discount codes and tier discounts
- **Fraud Prevention**
  - Delay point issuance until fulfillment/delivery
  - Automatic point deduction on refunds
- **Customer Messaging Defaults**
  - Global text for account page, checkout, product badges

### 3. Widgets & Integration
Frontend control center for customer-facing elements:

- **Checkout Widget**
  - Placement options and styling customization
  - Points balance, redemption slider, tier badge display
- **Customer Account Page Widget**
  - Placement and element configuration
  - Tier progress, transaction history, redeem button
- **Product Page Badge**
  - "Earn X points" badge with style and position options
- **Embedded Loyalty Dashboard**
  - Full loyalty section for storefront pages
- **Widget Visibility Rules**
  - Show/hide based on customer tags, tier, country

### 4. Rules & Promotions
Targeted campaigns and special offers:

- **Rule Types**
  - Earning boosts (e.g., "2× points on Collection: Suncare")
  - Redemption restrictions (e.g., "Points only redeemable on Collection: Premium")
  - Exclusive offers (e.g., "Gold tier gets 20% off accessories")
  - Tier bonuses
- **Applicability**
  - All products, selected collections, selected products, or product tags
- **Scheduling**
  - Start/end dates with customer visibility messages
- **Rule Templates**
  - Pre-built templates for common promotions

### 5. Customers
CRM functionality for loyalty program management:

- **Customer Management**
  - Search and filter by name, email, tier, points
  - Detailed customer profiles with loyalty stats
  - Points transaction history
- **Point Adjustments**
  - Add/subtract/set points with reason tracking
  - Manual tier changes
- **Bulk Operations**
  - Bulk point adjustments and tier changes
  - Tag management and data export
- **Summary Statistics**
  - Total customers, points issued, average order value, VIP customers

### 6. Transactions (Points Ledger)
Complete audit log of points flow:

- **Transaction Filtering**
  - Filter by date, event type, rule, customer
  - Advanced search across all transaction data
- **Event Types**
  - Points earned, redeemed, manually adjusted, expired, refunded
- **Detailed Transaction View**
  - Complete transaction information with linked orders
  - Customer context and rule application details
- **Export Functionality**
  - CSV export for accounting and analysis
- **Performance Insights**
  - Top earning rules and recent activity summaries

## Technical Stack

- **React 18** - Modern React with hooks
- **Shopify Polaris** - Official Shopify design system
- **React Router** - Client-side routing
- **Vite** - Fast build tool and dev server
- **Date-fns** - Date manipulation utilities

## Project Structure

```
src/
├── pages/
│   ├── PointsAndTiers.jsx    # Points & Tiers Rules Formation
│   ├── Settings.jsx          # Global settings and configuration
│   ├── WidgetsIntegration.jsx # Frontend widget controls
│   ├── RulesPromotions.jsx   # Targeted campaigns and rules
│   ├── Customers.jsx         # Customer management and CRM
│   └── Transactions.jsx      # Points ledger and audit log
├── App.jsx                   # Main app component with navigation
└── main.jsx                  # Application entry point
```

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Key Features Implementation

### Polaris Components Used
- **Navigation & Layout**: Frame, Navigation, TopBar, Page, Layout, Card
- **Forms**: FormLayout, TextField, Select, Checkbox, RadioButton, ChoiceList
- **Data Display**: ResourceList, ResourceItem, DataTable, Badge, Avatar
- **Interactions**: Modal, Popover, DatePicker, Filters, Pagination
- **Feedback**: Banner, Toast, EmptyState
- **Visual Elements**: ColorPicker, RangeSlider, Tabs

### State Management
- React hooks (useState) for component state
- Mock data structure representing realistic loyalty program data
- Proper state updates following React best practices

### User Experience
- Consistent Shopify admin experience using Polaris design system
- Intuitive navigation with clear page organization
- Comprehensive filtering and search capabilities
- Modal workflows for complex operations
- Responsive design suitable for desktop admin use

## Mock Data Structure

The application includes realistic mock data for:
- Customer profiles with loyalty statistics
- Points transactions with detailed audit trail
- Tier configurations and promotional rules
- Widget settings and visibility rules

## Future Enhancements

- Integration with Shopify Admin API
- Real-time data updates and webhook handling
- Advanced analytics and reporting
- Email notification templates
- Integration with Klaviyo/SMS platforms
- API key management for third-party integrations
- Multi-language support

## Development Notes

This is a frontend-only implementation using mock data. For production use, it would need:
- Backend API integration
- Authentication and authorization
- Database connections for persistent storage
- Shopify app authentication flow
- Webhook endpoints for real-time updates

The interface is designed to be pixel-perfect with Shopify's admin design standards and provides a comprehensive foundation for a production loyalty program application.