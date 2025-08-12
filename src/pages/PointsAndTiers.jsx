import React, { useState } from 'react'
import {
  Page,
  Layout,
  Card,
  FormLayout,
  TextField,
  Select,
  RadioButton,
  Checkbox,
  Button,
  Stack,
  Text,
  Divider,
  Badge,
  ButtonGroup,
  ResourceList,
  ResourceItem,
  Avatar,
  DatePicker,
  Popover,
  Icon,
  Banner
} from '@shopify/polaris'
import { CalendarIcon, DeleteIcon, EditIcon } from '@shopify/polaris-icons'

function PointsAndTiers() {
  const [earnRateType, setEarnRateType] = useState('points_per_dollar')
  const [earnRateValue, setEarnRateValue] = useState('1')
  const [earnRatePercentage, setEarnRatePercentage] = useState('5')
  const [includeTaxes, setIncludeTaxes] = useState(false)
  const [includeShipping, setIncludeShipping] = useState(false)
  const [excludeDiscounts, setExcludeDiscounts] = useState(true)
  
  const [tierCount, setTierCount] = useState('4')
  const [tierCriteria, setTierCriteria] = useState('lifetime_spend')
  
  const [redemptionRate, setRedemptionRate] = useState('100')
  const [redemptionValue, setRedemptionValue] = useState('1')
  const [minRedemption, setMinRedemption] = useState('500')
  const [redemptionIncrement, setRedemptionIncrement] = useState('100')
  
  const [expiryPeriod, setExpiryPeriod] = useState('12')
  const [expiryType, setExpiryType] = useState('rolling')
  
  const [showPromotionForm, setShowPromotionForm] = useState(false)
  const [promotionName, setPromotionName] = useState('')
  const [promotionMultiplier, setPromotionMultiplier] = useState('2')
  const [dateRangePickerActive, setDateRangePickerActive] = useState(false)
  const [promotionDateRange, setPromotionDateRange] = useState({
    start: new Date(),
    end: new Date()
  })

  const [tiers, setTiers] = useState([
    {
      id: '1',
      name: 'Bronze',
      criteria: 0,
      multiplier: 1,
      perks: ['Standard earning rate']
    },
    {
      id: '2',
      name: 'Silver',
      criteria: 500,
      multiplier: 1.25,
      perks: ['1.25× points multiplier', '5% tier discount']
    },
    {
      id: '3',
      name: 'Gold',
      criteria: 1500,
      multiplier: 1.5,
      perks: ['1.5× points multiplier', '10% tier discount', 'Free shipping']
    },
    {
      id: '4',
      name: 'VIP',
      criteria: 5000,
      multiplier: 2,
      perks: ['2× points multiplier', '15% tier discount', 'Free shipping', 'Bonus points on birthday']
    }
  ])

  const [promotions, setPromotions] = useState([
    {
      id: '1',
      name: 'Holiday Double Points',
      multiplier: 2,
      startDate: '2024-12-01',
      endDate: '2024-12-31',
      active: true
    }
  ])

  const earnRateOptions = [
    { label: 'Points per dollar spent', value: 'points_per_dollar' },
    { label: 'Percentage of spend', value: 'percentage' }
  ]

  const tierCriteriaOptions = [
    { label: 'Lifetime spend ($)', value: 'lifetime_spend' },
    { label: 'Points earned', value: 'points_earned' },
    { label: 'Order count', value: 'order_count' },
    { label: 'Custom metrics', value: 'custom' }
  ]

  const expiryTypeOptions = [
    { label: 'Rolling (from earn date)', value: 'rolling' },
    { label: 'Fixed calendar period', value: 'fixed' }
  ]

  const handleSaveSettings = () => {
    // Save settings logic
    console.log('Saving settings...')
  }

  const handleAddPromotion = () => {
    if (promotionName && promotionMultiplier) {
      const newPromotion = {
        id: Date.now().toString(),
        name: promotionName,
        multiplier: parseFloat(promotionMultiplier),
        startDate: promotionDateRange.start.toISOString().split('T')[0],
        endDate: promotionDateRange.end.toISOString().split('T')[0],
        active: true
      }
      setPromotions([...promotions, newPromotion])
      setPromotionName('')
      setPromotionMultiplier('2')
      setShowPromotionForm(false)
    }
  }

  const renderTierItem = (tier) => {
    const { id, name, criteria, multiplier, perks } = tier
    
    return (
      <ResourceItem
        id={id}
        media={<Avatar customer size="medium" name={name} />}
        accessibilityLabel={`Tier ${name}`}
        shortcutActions={[
          { content: 'Edit', onAction: () => console.log('Edit tier', id) },
          { content: 'Delete', onAction: () => console.log('Delete tier', id) }
        ]}
      >
        <Stack>
          <Stack.Item fill>
            <Text variant="bodyMd" fontWeight="bold">
              {name}
            </Text>
            <Text variant="bodySm" color="subdued">
              {tierCriteria === 'lifetime_spend' && `$${criteria}+ lifetime spend`}
              {tierCriteria === 'points_earned' && `${criteria}+ points earned`}
              {tierCriteria === 'order_count' && `${criteria}+ orders`}
            </Text>
            <Text variant="bodySm">
              {multiplier}× points multiplier
            </Text>
            <Stack spacing="tight">
              {perks.map((perk, index) => (
                <Badge key={index} status="info">{perk}</Badge>
              ))}
            </Stack>
          </Stack.Item>
        </Stack>
      </ResourceItem>
    )
  }

  const renderPromotionItem = (promotion) => {
    const { id, name, multiplier, startDate, endDate, active } = promotion
    
    return (
      <ResourceItem
        id={id}
        accessibilityLabel={`Promotion ${name}`}
        shortcutActions={[
          { content: 'Edit', onAction: () => console.log('Edit promotion', id) },
          { content: 'Delete', onAction: () => console.log('Delete promotion', id) }
        ]}
      >
        <Stack>
          <Stack.Item fill>
            <Stack vertical spacing="tight">
              <Stack>
                <Text variant="bodyMd" fontWeight="bold">
                  {name}
                </Text>
                <Badge status={active ? 'success' : 'critical'}>
                  {active ? 'Active' : 'Inactive'}
                </Badge>
              </Stack>
              <Text variant="bodySm" color="subdued">
                {multiplier}× points multiplier
              </Text>
              <Text variant="bodySm" color="subdued">
                {startDate} to {endDate}
              </Text>
            </Stack>
          </Stack.Item>
        </Stack>
      </ResourceItem>
    )
  }

  return (
    <Page
      title="Points & Tiers Rules Formation"
      subtitle="Configure your loyalty program engine"
      primaryAction={{
        content: 'Save Configuration',
        onAction: handleSaveSettings
      }}
    >
      <Layout>
        <Layout.Section>
          <Banner status="info">
            <p>
              This is your loyalty program's engine configuration. Changes here will affect how customers earn points, progress through tiers, and redeem rewards.
            </p>
          </Banner>
        </Layout.Section>

        {/* Base Earn Rate Section */}
        <Layout.Section>
          <Card title="Base Earn Rate" sectioned>
            <FormLayout>
              <Select
                label="Earning method"
                options={earnRateOptions}
                value={earnRateType}
                onChange={setEarnRateType}
              />
              
              {earnRateType === 'points_per_dollar' ? (
                <TextField
                  label="Points per dollar spent"
                  value={earnRateValue}
                  onChange={setEarnRateValue}
                  type="number"
                  min="0"
                  step="0.1"
                  suffix="points per $1"
                />
              ) : (
                <TextField
                  label="Percentage of spend"
                  value={earnRatePercentage}
                  onChange={setEarnRatePercentage}
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  suffix="%"
                />
              )}

              <Text variant="headingMd">Include/Exclude Options</Text>
              
              <Checkbox
                label="Include taxes in point calculation"
                checked={includeTaxes}
                onChange={setIncludeTaxes}
              />
              
              <Checkbox
                label="Include shipping in point calculation"
                checked={includeShipping}
                onChange={setIncludeShipping}
              />
              
              <Checkbox
                label="Exclude discounted amount from point calculation"
                checked={excludeDiscounts}
                onChange={setExcludeDiscounts}
              />
            </FormLayout>
          </Card>
        </Layout.Section>

        {/* Tier Structure Section */}
        <Layout.Section>
          <Card title="Tier Structure" sectioned>
            <FormLayout>
              <TextField
                label="Number of tiers"
                value={tierCount}
                onChange={setTierCount}
                type="number"
                min="1"
                max="10"
              />
              
              <Select
                label="Tier progression criteria"
                options={tierCriteriaOptions}
                value={tierCriteria}
                onChange={setTierCriteria}
              />
            </FormLayout>
            
            <div style={{ marginTop: '1rem' }}>
              <Text variant="headingMd">Current Tiers</Text>
              <ResourceList
                resourceName={{ singular: 'tier', plural: 'tiers' }}
                items={tiers}
                renderItem={renderTierItem}
              />
            </div>
          </Card>
        </Layout.Section>

        {/* Redemption Rate Section */}
        <Layout.Section>
          <Card title="Redemption Rate" sectioned>
            <FormLayout>
              <FormLayout.Group>
                <TextField
                  label="Points required"
                  value={redemptionRate}
                  onChange={setRedemptionRate}
                  type="number"
                  min="1"
                  suffix="points"
                />
                <TextField
                  label="Dollar value"
                  value={redemptionValue}
                  onChange={setRedemptionValue}
                  type="number"
                  min="0"
                  step="0.01"
                  prefix="$"
                />
              </FormLayout.Group>
              
              <TextField
                label="Minimum redemption threshold"
                value={minRedemption}
                onChange={setMinRedemption}
                type="number"
                min="0"
                suffix="points"
                helpText="Customers must have at least this many points to redeem"
              />
              
              <TextField
                label="Redemption increment"
                value={redemptionIncrement}
                onChange={setRedemptionIncrement}
                type="number"
                min="1"
                suffix="points"
                helpText="Customers can only redeem in multiples of this amount"
              />
            </FormLayout>
          </Card>
        </Layout.Section>

        {/* Expiry Rules Section */}
        <Layout.Section>
          <Card title="Expiry Rules" sectioned>
            <FormLayout>
              <TextField
                label="Points expiry period"
                value={expiryPeriod}
                onChange={setExpiryPeriod}
                type="number"
                min="1"
                suffix="months"
              />
              
              <Select
                label="Expiry type"
                options={expiryTypeOptions}
                value={expiryType}
                onChange={setExpiryType}
              />
            </FormLayout>
          </Card>
        </Layout.Section>

        {/* Promotional Multipliers Section */}
        <Layout.Section>
          <Card
            title="Promotional Multipliers"
            sectioned
            actions={[
              {
                content: 'Add Promotion',
                onAction: () => setShowPromotionForm(!showPromotionForm)
              }
            ]}
          >
            {showPromotionForm && (
              <div style={{ marginBottom: '1rem' }}>
                <FormLayout>
                  <TextField
                    label="Promotion name"
                    value={promotionName}
                    onChange={setPromotionName}
                    placeholder="e.g., Holiday Double Points"
                  />
                  
                  <TextField
                    label="Points multiplier"
                    value={promotionMultiplier}
                    onChange={setPromotionMultiplier}
                    type="number"
                    min="1"
                    step="0.1"
                    suffix="×"
                  />
                  
                  <Popover
                    active={dateRangePickerActive}
                    activator={
                      <Button
                        icon={CalendarIcon}
                        onClick={() => setDateRangePickerActive(!dateRangePickerActive)}
                      >
                        Select Date Range
                      </Button>
                    }
                    onClose={() => setDateRangePickerActive(false)}
                  >
                    <DatePicker
                      month={promotionDateRange.start.getMonth()}
                      year={promotionDateRange.start.getFullYear()}
                      selected={promotionDateRange}
                      onMonthChange={(month, year) => {
                        setPromotionDateRange({
                          ...promotionDateRange,
                          start: new Date(year, month, promotionDateRange.start.getDate())
                        })
                      }}
                      allowRange
                    />
                  </Popover>
                  
                  <ButtonGroup>
                    <Button primary onClick={handleAddPromotion}>
                      Add Promotion
                    </Button>
                    <Button onClick={() => setShowPromotionForm(false)}>
                      Cancel
                    </Button>
                  </ButtonGroup>
                </FormLayout>
                <Divider />
              </div>
            )}

            <ResourceList
              resourceName={{ singular: 'promotion', plural: 'promotions' }}
              items={promotions}
              renderItem={renderPromotionItem}
              emptyState={
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <Text variant="bodyMd" color="subdued">
                    No active promotions. Create your first promotional campaign.
                  </Text>
                </div>
              }
            />
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  )
}

export default PointsAndTiers