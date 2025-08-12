import React, { useState } from 'react'
import {
  Page,
  Layout,
  Card,
  FormLayout,
  TextField,
  Select,
  Checkbox,
  Button,
  Stack,
  Text,
  Divider,
  Badge,
  ButtonGroup,
  ColorPicker,
  RangeSlider,
  ChoiceList,
  Banner,
  Tabs,
  Frame
} from '@shopify/polaris'

function WidgetsIntegration() {
  const [selectedTab, setSelectedTab] = useState(0)
  
  // Checkout Widget Settings
  const [checkoutEnabled, setCheckoutEnabled] = useState(true)
  const [checkoutPlacement, setCheckoutPlacement] = useState('before_payment')
  const [checkoutShowBalance, setCheckoutShowBalance] = useState(true)
  const [checkoutShowSlider, setCheckoutShowSlider] = useState(true)
  const [checkoutShowTierBadge, setCheckoutShowTierBadge] = useState(true)
  const [checkoutPrimaryColor, setCheckoutPrimaryColor] = useState('#007ace')
  const [checkoutFontSize, setCheckoutFontSize] = useState(14)
  const [checkoutButtonStyle, setCheckoutButtonStyle] = useState('primary')
  
  // Account Page Widget Settings
  const [accountEnabled, setAccountEnabled] = useState(true)
  const [accountPlacement, setAccountPlacement] = useState('top')
  const [accountShowProgress, setAccountShowProgress] = useState(true)
  const [accountShowTransactions, setAccountShowTransactions] = useState(true)
  const [accountShowRedeemButton, setAccountShowRedeemButton] = useState(true)
  const [accountPrimaryColor, setAccountPrimaryColor] = useState('#007ace')
  const [accountCustomText, setAccountCustomText] = useState('Your VIP Status')
  
  // Product Badge Settings
  const [badgeEnabled, setBadgeEnabled] = useState(true)
  const [badgePosition, setBadgePosition] = useState('top_right')
  const [badgeStyle, setBadgeStyle] = useState('modern')
  const [badgeColor, setBadgeColor] = useState('#28a745')
  const [badgeTextColor, setBadgeTextColor] = useState('#ffffff')
  const [badgeText, setBadgeText] = useState('Earn {points} points')
  
  // Embedded Dashboard Settings
  const [dashboardEnabled, setDashboardEnabled] = useState(false)
  const [dashboardPage, setDashboardPage] = useState('account')
  
  // Visibility Rules
  const [visibilityRules, setVisibilityRules] = useState([])
  const [newRuleType, setNewRuleType] = useState('customer_tag')
  const [newRuleValue, setNewRuleValue] = useState('')
  const [newRuleAction, setNewRuleAction] = useState('show')

  const checkoutPlacementOptions = [
    { label: 'Before payment method', value: 'before_payment' },
    { label: 'Under order summary', value: 'under_summary' },
    { label: 'Above order total', value: 'above_total' },
    { label: 'Custom position', value: 'custom' }
  ]

  const accountPlacementOptions = [
    { label: 'Top of account page', value: 'top' },
    { label: 'In sidebar', value: 'sidebar' },
    { label: 'Custom section', value: 'custom' }
  ]

  const badgePositionOptions = [
    { label: 'Top right', value: 'top_right' },
    { label: 'Top left', value: 'top_left' },
    { label: 'Bottom right', value: 'bottom_right' },
    { label: 'Bottom left', value: 'bottom_left' },
    { label: 'Above title', value: 'above_title' },
    { label: 'Below price', value: 'below_price' }
  ]

  const badgeStyleOptions = [
    { label: 'Modern', value: 'modern' },
    { label: 'Classic', value: 'classic' },
    { label: 'Minimal', value: 'minimal' },
    { label: 'Bold', value: 'bold' }
  ]

  const buttonStyleOptions = [
    { label: 'Primary', value: 'primary' },
    { label: 'Secondary', value: 'secondary' },
    { label: 'Outline', value: 'outline' },
    { label: 'Plain', value: 'plain' }
  ]

  const visibilityRuleTypeOptions = [
    { label: 'Customer tag', value: 'customer_tag' },
    { label: 'Customer tier', value: 'tier' },
    { label: 'Country', value: 'country' },
    { label: 'Customer group', value: 'customer_group' }
  ]

  const ruleActionOptions = [
    { label: 'Show widget', value: 'show' },
    { label: 'Hide widget', value: 'hide' }
  ]

  const handleSaveWidgets = () => {
    console.log('Saving widget settings...')
  }

  const handleAddVisibilityRule = () => {
    if (newRuleValue) {
      const newRule = {
        id: Date.now().toString(),
        type: newRuleType,
        value: newRuleValue,
        action: newRuleAction
      }
      setVisibilityRules([...visibilityRules, newRule])
      setNewRuleValue('')
    }
  }

  const handleRemoveVisibilityRule = (ruleId) => {
    setVisibilityRules(visibilityRules.filter(rule => rule.id !== ruleId))
  }

  const tabs = [
    {
      id: 'checkout',
      content: 'Checkout Widget',
      panelID: 'checkout-panel'
    },
    {
      id: 'account',
      content: 'Account Page Widget',
      panelID: 'account-panel'
    },
    {
      id: 'product',
      content: 'Product Badge',
      panelID: 'product-panel'
    },
    {
      id: 'dashboard',
      content: 'Embedded Dashboard',
      panelID: 'dashboard-panel'
    },
    {
      id: 'visibility',
      content: 'Visibility Rules',
      panelID: 'visibility-panel'
    }
  ]

  const renderCheckoutWidget = () => (
    <Layout.Section>
      <Card title="Checkout Widget Configuration" sectioned>
        <FormLayout>
          <Checkbox
            label="Enable checkout widget"
            checked={checkoutEnabled}
            onChange={setCheckoutEnabled}
          />
          
          {checkoutEnabled && (
            <>
              <Select
                label="Widget placement"
                options={checkoutPlacementOptions}
                value={checkoutPlacement}
                onChange={setCheckoutPlacement}
              />
              
              <Text variant="headingMd">Display Elements</Text>
              
              <Checkbox
                label="Show points balance"
                checked={checkoutShowBalance}
                onChange={setCheckoutShowBalance}
              />
              
              <Checkbox
                label="Show redemption slider"
                checked={checkoutShowSlider}
                onChange={setCheckoutShowSlider}
              />
              
              <Checkbox
                label="Show tier badge"
                checked={checkoutShowTierBadge}
                onChange={setCheckoutShowTierBadge}
              />
              
              <Divider />
              
              <Text variant="headingMd">Styling</Text>
              
              <div style={{ marginBottom: '1rem' }}>
                <Text variant="bodyMd">Primary color</Text>
                <ColorPicker
                  color={checkoutPrimaryColor}
                  onChange={setCheckoutPrimaryColor}
                />
              </div>
              
              <RangeSlider
                label="Font size"
                value={checkoutFontSize}
                onChange={setCheckoutFontSize}
                min={10}
                max={24}
                suffix="px"
              />
              
              <Select
                label="Button style"
                options={buttonStyleOptions}
                value={checkoutButtonStyle}
                onChange={setCheckoutButtonStyle}
              />
            </>
          )}
        </FormLayout>
      </Card>
    </Layout.Section>
  )

  const renderAccountWidget = () => (
    <Layout.Section>
      <Card title="Account Page Widget Configuration" sectioned>
        <FormLayout>
          <Checkbox
            label="Enable account page widget"
            checked={accountEnabled}
            onChange={setAccountEnabled}
          />
          
          {accountEnabled && (
            <>
              <Select
                label="Widget placement"
                options={accountPlacementOptions}
                value={accountPlacement}
                onChange={setAccountPlacement}
              />
              
              <Text variant="headingMd">Display Elements</Text>
              
              <Checkbox
                label="Show tier progress bar"
                checked={accountShowProgress}
                onChange={setAccountShowProgress}
              />
              
              <Checkbox
                label="Show recent transactions"
                checked={accountShowTransactions}
                onChange={setAccountShowTransactions}
              />
              
              <Checkbox
                label="Show redeem button"
                checked={accountShowRedeemButton}
                onChange={setAccountShowRedeemButton}
              />
              
              <Divider />
              
              <Text variant="headingMd">Styling</Text>
              
              <div style={{ marginBottom: '1rem' }}>
                <Text variant="bodyMd">Primary color</Text>
                <ColorPicker
                  color={accountPrimaryColor}
                  onChange={setAccountPrimaryColor}
                />
              </div>
              
              <TextField
                label="Custom header text"
                value={accountCustomText}
                onChange={setAccountCustomText}
                helpText="Text displayed at the top of the loyalty section"
              />
            </>
          )}
        </FormLayout>
      </Card>
    </Layout.Section>
  )

  const renderProductBadge = () => (
    <Layout.Section>
      <Card title="Product Badge Configuration" sectioned>
        <FormLayout>
          <Checkbox
            label="Enable product badges"
            checked={badgeEnabled}
            onChange={setBadgeEnabled}
          />
          
          {badgeEnabled && (
            <>
              <Select
                label="Badge position"
                options={badgePositionOptions}
                value={badgePosition}
                onChange={setBadgePosition}
              />
              
              <Select
                label="Badge style"
                options={badgeStyleOptions}
                value={badgeStyle}
                onChange={setBadgeStyle}
              />
              
              <TextField
                label="Badge text"
                value={badgeText}
                onChange={setBadgeText}
                helpText="Use {points} to display calculated points for the product"
              />
              
              <Divider />
              
              <Text variant="headingMd">Colors</Text>
              
              <div style={{ marginBottom: '1rem' }}>
                <Text variant="bodyMd">Background color</Text>
                <ColorPicker
                  color={badgeColor}
                  onChange={setBadgeColor}
                />
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <Text variant="bodyMd">Text color</Text>
                <ColorPicker
                  color={badgeTextColor}
                  onChange={setBadgeTextColor}
                />
              </div>
            </>
          )}
        </FormLayout>
      </Card>
    </Layout.Section>
  )

  const renderEmbeddedDashboard = () => (
    <Layout.Section>
      <Card title="Embedded Dashboard Configuration" sectioned>
        <Banner status="info">
          <p>Create a dedicated loyalty page on your storefront with a full dashboard experience.</p>
        </Banner>
        
        <FormLayout>
          <Checkbox
            label="Enable embedded dashboard"
            checked={dashboardEnabled}
            onChange={setDashboardEnabled}
          />
          
          {dashboardEnabled && (
            <>
              <TextField
                label="Dashboard page URL"
                value={dashboardPage}
                onChange={setDashboardPage}
                prefix="/pages/"
                helpText="Create a page in your Shopify admin and enter the handle here"
              />
              
              <Text variant="bodyMd" color="subdued">
                The embedded dashboard will include:
              </Text>
              <ul style={{ marginLeft: '1rem', marginTop: '0.5rem' }}>
                <li>Complete points balance and history</li>
                <li>Tier progress with visual indicators</li>
                <li>Available rewards and redemption options</li>
                <li>Tier benefits and upcoming rewards</li>
                <li>Recent activity timeline</li>
              </ul>
            </>
          )}
        </FormLayout>
      </Card>
    </Layout.Section>
  )

  const renderVisibilityRules = () => (
    <Layout.Section>
      <Card title="Widget Visibility Rules" sectioned>
        <Text variant="bodyMd" color="subdued">
          Control when widgets are shown or hidden based on customer attributes
        </Text>
        
        <FormLayout>
          <FormLayout.Group>
            <Select
              label="Rule type"
              options={visibilityRuleTypeOptions}
              value={newRuleType}
              onChange={setNewRuleType}
            />
            <TextField
              label="Value"
              value={newRuleValue}
              onChange={setNewRuleValue}
              placeholder="e.g., VIP, Gold, US"
            />
            <Select
              label="Action"
              options={ruleActionOptions}
              value={newRuleAction}
              onChange={setNewRuleAction}
            />
          </FormLayout.Group>
          
          <Button primary onClick={handleAddVisibilityRule}>
            Add Rule
          </Button>
        </FormLayout>
        
        {visibilityRules.length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <Text variant="headingMd">Current Rules</Text>
            <Stack vertical spacing="tight">
              {visibilityRules.map((rule) => (
                <Card key={rule.id} sectioned>
                  <Stack alignment="center">
                    <Stack.Item fill>
                      <Text variant="bodyMd">
                        {rule.action === 'show' ? 'Show' : 'Hide'} widgets when{' '}
                        <Text fontWeight="bold">{rule.type}</Text> is{' '}
                        <Text fontWeight="bold">{rule.value}</Text>
                      </Text>
                    </Stack.Item>
                    <Button
                      destructive
                      plain
                      onClick={() => handleRemoveVisibilityRule(rule.id)}
                    >
                      Remove
                    </Button>
                  </Stack>
                </Card>
              ))}
            </Stack>
          </div>
        )}
      </Card>
    </Layout.Section>
  )

  const renderTabContent = () => {
    switch (selectedTab) {
      case 0:
        return renderCheckoutWidget()
      case 1:
        return renderAccountWidget()
      case 2:
        return renderProductBadge()
      case 3:
        return renderEmbeddedDashboard()
      case 4:
        return renderVisibilityRules()
      default:
        return renderCheckoutWidget()
    }
  }

  return (
    <Page
      title="Widgets & Integration"
      subtitle="Frontend control center — customize what customers see"
      primaryAction={{
        content: 'Save Widget Settings',
        onAction: handleSaveWidgets
      }}
    >
      <Layout>
        <Layout.Section>
          <Banner status="info">
            <p>
              Configure how your loyalty program appears on your storefront. Customize widgets, styling, and visibility rules.
            </p>
          </Banner>
        </Layout.Section>

        <Layout.Section>
          <Card>
            <Tabs
              tabs={tabs}
              selected={selectedTab}
              onSelect={setSelectedTab}
            >
              {renderTabContent()}
            </Tabs>
          </Card>
        </Layout.Section>

        {/* Preview Section */}
        <Layout.Section>
          <Card title="Widget Preview" sectioned>
            <Banner status="warning">
              <p>
                Widget previews will be available once you save your settings. Use the Shopify Theme Editor to see live previews.
              </p>
            </Banner>
            
            <Stack>
              <Button>Preview in Theme Editor</Button>
              <Button outline>Generate Preview Code</Button>
            </Stack>
          </Card>
        </Layout.Section>

        {/* Installation Instructions */}
        <Layout.Section>
          <Card title="Installation Instructions" sectioned>
            <Text variant="headingMd">Automatic Installation (Recommended)</Text>
            <Text variant="bodyMd" color="subdued">
              Widgets are automatically installed in supported themes. No coding required.
            </Text>
            
            <div style={{ marginTop: '1rem' }}>
              <Text variant="headingMd">Manual Installation</Text>
              <Text variant="bodyMd" color="subdued">
                For custom themes or advanced positioning, copy the widget code snippets.
              </Text>
              
              <Stack spacing="tight" vertical>
                <Button outline>Get Checkout Widget Code</Button>
                <Button outline>Get Account Widget Code</Button>
                <Button outline>Get Product Badge Code</Button>
              </Stack>
            </div>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  )
}

export default WidgetsIntegration