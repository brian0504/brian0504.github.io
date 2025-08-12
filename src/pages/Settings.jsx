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
  ResourceList,
  ResourceItem,
  ChoiceList,
  Banner,
  Tooltip,
  Icon
} from '@shopify/polaris'
import { QuestionMarkIcon } from '@shopify/polaris-icons'

function Settings() {
  const [programEnabled, setProgramEnabled] = useState(true)
  const [programName, setProgramName] = useState('VIP Rewards')
  const [programDescription, setProgramDescription] = useState('Earn points with every purchase and unlock exclusive rewards!')
  
  const [baseCurrency, setBaseCurrency] = useState('USD')
  const [multiCurrencyEnabled, setMultiCurrencyEnabled] = useState(false)
  const [conversionMode, setConversionMode] = useState('auto')
  
  const [enabledChannels, setEnabledChannels] = useState(['online_store', 'pos'])
  const [enableSubscriptions, setEnableSubscriptions] = useState(true)
  const [enablePreorders, setEnablePreorders] = useState(false)
  const [enableDraftOrders, setEnableDraftOrders] = useState(true)
  
  const [excludedProducts, setExcludedProducts] = useState([])
  const [excludedCollections, setExcludedCollections] = useState([])
  
  const [allowStackingWithCodes, setAllowStackingWithCodes] = useState(true)
  const [allowTierDiscountStacking, setAllowTierDiscountStacking] = useState(false)
  
  const [delayPointIssuance, setDelayPointIssuance] = useState(true)
  const [fulfillmentDelay, setFulfillmentDelay] = useState('fulfilled')
  const [autoDeductRefunds, setAutoDeductRefunds] = useState(true)
  
  const [accountPageText, setAccountPageText] = useState('Welcome to our VIP Rewards program! Earn points with every purchase.')
  const [checkoutText, setCheckoutText] = useState('Use your points to save on this order!')
  const [productBadgeText, setProductBadgeText] = useState('Earn {points} points')

  const currencyOptions = [
    { label: 'USD - US Dollar', value: 'USD' },
    { label: 'EUR - Euro', value: 'EUR' },
    { label: 'GBP - British Pound', value: 'GBP' },
    { label: 'CAD - Canadian Dollar', value: 'CAD' },
    { label: 'AUD - Australian Dollar', value: 'AUD' },
    { label: 'JPY - Japanese Yen', value: 'JPY' }
  ]

  const conversionModeOptions = [
    { label: 'Automatic conversion using current rates', value: 'auto' },
    { label: 'Manual override rates', value: 'manual' }
  ]

  const channelOptions = [
    { label: 'Online Store', value: 'online_store' },
    { label: 'Point of Sale (POS)', value: 'pos' },
    { label: 'Draft Orders', value: 'draft_orders' },
    { label: 'Facebook & Instagram', value: 'social' },
    { label: 'Amazon', value: 'amazon' }
  ]

  const fulfillmentDelayOptions = [
    { label: 'When order is fulfilled', value: 'fulfilled' },
    { label: 'When order is delivered', value: 'delivered' },
    { label: 'After X days', value: 'custom_days' }
  ]

  const handleSaveSettings = () => {
    console.log('Saving settings...')
    // Save settings logic
  }

  const renderExcludedProductItem = (product) => {
    return (
      <ResourceItem
        id={product.id}
        accessibilityLabel={`Product ${product.name}`}
        shortcutActions={[
          { content: 'Remove', onAction: () => console.log('Remove product', product.id) }
        ]}
      >
        <Stack>
          <Stack.Item fill>
            <Text variant="bodyMd" fontWeight="bold">
              {product.name}
            </Text>
            <Text variant="bodySm" color="subdued">
              SKU: {product.sku}
            </Text>
          </Stack.Item>
        </Stack>
      </ResourceItem>
    )
  }

  const renderExcludedCollectionItem = (collection) => {
    return (
      <ResourceItem
        id={collection.id}
        accessibilityLabel={`Collection ${collection.name}`}
        shortcutActions={[
          { content: 'Remove', onAction: () => console.log('Remove collection', collection.id) }
        ]}
      >
        <Stack>
          <Stack.Item fill>
            <Text variant="bodyMd" fontWeight="bold">
              {collection.name}
            </Text>
            <Text variant="bodySm" color="subdued">
              {collection.productCount} products
            </Text>
          </Stack.Item>
        </Stack>
      </ResourceItem>
    )
  }

  return (
    <Page
      title="Settings"
      subtitle="Global configuration & operational controls"
      primaryAction={{
        content: 'Save Settings',
        onAction: handleSaveSettings
      }}
    >
      <Layout>
        <Layout.Section>
          <Banner status="info">
            <p>
              Configure global settings for your loyalty program. These settings affect the entire program across all channels.
            </p>
          </Banner>
        </Layout.Section>

        {/* Program Control Section */}
        <Layout.Section>
          <Card title="Program Control" sectioned>
            <FormLayout>
              <Stack>
                <Checkbox
                  label="Enable loyalty program"
                  checked={programEnabled}
                  onChange={setProgramEnabled}
                />
                <Tooltip content="When disabled, customers cannot earn or redeem points, but existing data is preserved">
                  <Icon source={QuestionMarkIcon} />
                </Tooltip>
              </Stack>
              
              <TextField
                label="Program name"
                value={programName}
                onChange={setProgramName}
                helpText="This name will be displayed to customers"
              />
              
              <TextField
                label="Program description"
                value={programDescription}
                onChange={setProgramDescription}
                multiline={3}
                helpText="Customer-facing description of your loyalty program"
              />
            </FormLayout>
          </Card>
        </Layout.Section>

        {/* Currency Settings Section */}
        <Layout.Section>
          <Card title="Currency Settings" sectioned>
            <FormLayout>
              <Select
                label="Base currency"
                options={currencyOptions}
                value={baseCurrency}
                onChange={setBaseCurrency}
                helpText="Primary currency for points calculations"
              />
              
              <Checkbox
                label="Enable multi-currency support"
                checked={multiCurrencyEnabled}
                onChange={setMultiCurrencyEnabled}
              />
              
              {multiCurrencyEnabled && (
                <Select
                  label="Currency conversion mode"
                  options={conversionModeOptions}
                  value={conversionMode}
                  onChange={setConversionMode}
                />
              )}
            </FormLayout>
          </Card>
        </Layout.Section>

        {/* Channels Section */}
        <Layout.Section>
          <Card title="Channels" sectioned>
            <FormLayout>
              <ChoiceList
                title="Apply loyalty program to:"
                choices={channelOptions}
                selected={enabledChannels}
                onChange={setEnabledChannels}
                allowMultiple
              />
              
              <Divider />
              
              <Text variant="headingMd">Order Source Rules</Text>
              
              <Checkbox
                label="Include subscription orders"
                checked={enableSubscriptions}
                onChange={setEnableSubscriptions}
                helpText="Allow earning points on recurring subscription orders"
              />
              
              <Checkbox
                label="Include pre-orders"
                checked={enablePreorders}
                onChange={setEnablePreorders}
                helpText="Allow earning points on pre-ordered items"
              />
              
              <Checkbox
                label="Include draft orders"
                checked={enableDraftOrders}
                onChange={setEnableDraftOrders}
                helpText="Allow earning points on manually created draft orders"
              />
            </FormLayout>
          </Card>
        </Layout.Section>

        {/* Exclusions Section */}
        <Layout.Section>
          <Card 
            title="Exclusions" 
            sectioned
            actions={[
              { content: 'Add Products', onAction: () => console.log('Add products') },
              { content: 'Add Collections', onAction: () => console.log('Add collections') }
            ]}
          >
            <Text variant="bodyMd" color="subdued">
              Products and collections excluded from earning and redemption
            </Text>
            
            {excludedProducts.length > 0 && (
              <div style={{ marginTop: '1rem' }}>
                <Text variant="headingMd">Excluded Products</Text>
                <ResourceList
                  resourceName={{ singular: 'product', plural: 'products' }}
                  items={excludedProducts}
                  renderItem={renderExcludedProductItem}
                />
              </div>
            )}
            
            {excludedCollections.length > 0 && (
              <div style={{ marginTop: '1rem' }}>
                <Text variant="headingMd">Excluded Collections</Text>
                <ResourceList
                  resourceName={{ singular: 'collection', plural: 'collections' }}
                  items={excludedCollections}
                  renderItem={renderExcludedCollectionItem}
                />
              </div>
            )}
            
            {excludedProducts.length === 0 && excludedCollections.length === 0 && (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <Text variant="bodyMd" color="subdued">
                  No exclusions set. All products are eligible for loyalty program.
                </Text>
              </div>
            )}
          </Card>
        </Layout.Section>

        {/* Stacking Rules Section */}
        <Layout.Section>
          <Card title="Stacking Rules" sectioned>
            <FormLayout>
              <Checkbox
                label="Allow points to stack with discount codes"
                checked={allowStackingWithCodes}
                onChange={setAllowStackingWithCodes}
                helpText="Customers can earn points even when using discount codes"
              />
              
              <Checkbox
                label="Allow tier discounts to stack with redeemed points"
                checked={allowTierDiscountStacking}
                onChange={setAllowTierDiscountStacking}
                helpText="Customers can use both tier discounts and point redemptions together"
              />
            </FormLayout>
          </Card>
        </Layout.Section>

        {/* Fraud Prevention Section */}
        <Layout.Section>
          <Card title="Fraud Prevention" sectioned>
            <FormLayout>
              <Checkbox
                label="Delay point issuance until order completion"
                checked={delayPointIssuance}
                onChange={setDelayPointIssuance}
                helpText="Prevent point fraud by waiting until orders are processed"
              />
              
              {delayPointIssuance && (
                <Select
                  label="Issue points when order is:"
                  options={fulfillmentDelayOptions}
                  value={fulfillmentDelay}
                  onChange={setFulfillmentDelay}
                />
              )}
              
              <Checkbox
                label="Automatically deduct points on refunds"
                checked={autoDeductRefunds}
                onChange={setAutoDeductRefunds}
                helpText="Remove earned points when orders are refunded"
              />
            </FormLayout>
          </Card>
        </Layout.Section>

        {/* Customer Messaging Defaults Section */}
        <Layout.Section>
          <Card title="Customer Messaging Defaults" sectioned>
            <FormLayout>
              <TextField
                label="Account page message"
                value={accountPageText}
                onChange={setAccountPageText}
                multiline={2}
                helpText="Message displayed on customer account page"
              />
              
              <TextField
                label="Checkout widget text"
                value={checkoutText}
                onChange={setCheckoutText}
                helpText="Text displayed in checkout widget"
              />
              
              <TextField
                label="Product badge text"
                value={productBadgeText}
                onChange={setProductBadgeText}
                helpText="Text for product page badges. Use {points} to display calculated points"
              />
            </FormLayout>
          </Card>
        </Layout.Section>

        {/* Quick Actions */}
        <Layout.Section>
          <Card title="Quick Actions" sectioned>
            <Stack>
              <Button destructive onClick={() => console.log('Reset all settings')}>
                Reset All Settings
              </Button>
              <Button onClick={() => console.log('Export configuration')}>
                Export Configuration
              </Button>
              <Button onClick={() => console.log('Import configuration')}>
                Import Configuration
              </Button>
            </Stack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  )
}

export default Settings