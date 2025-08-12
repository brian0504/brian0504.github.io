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
  Avatar,
  DatePicker,
  Popover,
  Modal,
  ChoiceList,
  Banner,
  Tabs,
  EmptyState
} from '@shopify/polaris'
import { CalendarIcon, PlusIcon, EditIcon, DeleteIcon } from '@shopify/polaris-icons'

function RulesPromotions() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedRuleType, setSelectedRuleType] = useState('earning_boost')
  const [editingRule, setEditingRule] = useState(null)
  
  // Form states
  const [ruleName, setRuleName] = useState('')
  const [ruleDescription, setRuleDescription] = useState('')
  const [ruleType, setRuleType] = useState('earning_boost')
  const [multiplier, setMultiplier] = useState('2')
  const [discountType, setDiscountType] = useState('percentage')
  const [discountValue, setDiscountValue] = useState('20')
  const [applicability, setApplicability] = useState('all_products')
  const [selectedCollections, setSelectedCollections] = useState([])
  const [selectedProducts, setSelectedProducts] = useState([])
  const [customerTiers, setCustomerTiers] = useState([])
  const [customerTags, setCustomerTags] = useState('')
  const [startDate, setStartDate] = useState(new Date())
  const [endDate, setEndDate] = useState(new Date())
  const [datePickerActive, setDatePickerActive] = useState(false)
  const [isActive, setIsActive] = useState(true)
  const [customerMessage, setCustomerMessage] = useState('')

  const [rules, setRules] = useState([
    {
      id: '1',
      name: '2× Points on Suncare',
      description: 'Double points on all suncare products during summer',
      type: 'earning_boost',
      multiplier: 2,
      applicability: 'collections',
      collections: ['Suncare'],
      startDate: '2024-06-01',
      endDate: '2024-08-31',
      active: true,
      customerMessage: 'Earn double points on all suncare products!'
    },
    {
      id: '2',
      name: 'Gold Tier Accessories Discount',
      description: '20% off accessories for Gold tier members',
      type: 'exclusive_offer',
      discountType: 'percentage',
      discountValue: 20,
      applicability: 'collections',
      collections: ['Accessories'],
      tiers: ['Gold', 'VIP'],
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      active: true,
      customerMessage: 'Exclusive 20% off accessories for Gold members'
    },
    {
      id: '3',
      name: 'Points Only on Premium',
      description: 'Points can only be redeemed on premium products',
      type: 'redemption_restriction',
      applicability: 'collections',
      collections: ['Premium'],
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      active: false,
      customerMessage: 'Use your points on premium products only'
    }
  ])

  const ruleTypeOptions = [
    { label: 'Earning Boost', value: 'earning_boost' },
    { label: 'Redemption Restriction', value: 'redemption_restriction' },
    { label: 'Exclusive Offer', value: 'exclusive_offer' },
    { label: 'Tier Bonus', value: 'tier_bonus' }
  ]

  const applicabilityOptions = [
    { label: 'All products', value: 'all_products' },
    { label: 'Selected collections', value: 'collections' },
    { label: 'Selected products', value: 'products' },
    { label: 'Product tags', value: 'tags' }
  ]

  const discountTypeOptions = [
    { label: 'Percentage discount', value: 'percentage' },
    { label: 'Fixed amount discount', value: 'fixed' },
    { label: 'Free shipping', value: 'free_shipping' },
    { label: 'Buy X Get Y', value: 'bxgy' }
  ]

  const tierOptions = [
    { label: 'Bronze', value: 'bronze' },
    { label: 'Silver', value: 'silver' },
    { label: 'Gold', value: 'gold' },
    { label: 'VIP', value: 'vip' }
  ]

  const handleCreateRule = () => {
    const newRule = {
      id: Date.now().toString(),
      name: ruleName,
      description: ruleDescription,
      type: ruleType,
      multiplier: ruleType === 'earning_boost' ? parseFloat(multiplier) : undefined,
      discountType: ruleType === 'exclusive_offer' ? discountType : undefined,
      discountValue: ruleType === 'exclusive_offer' ? parseFloat(discountValue) : undefined,
      applicability,
      collections: applicability === 'collections' ? selectedCollections : undefined,
      products: applicability === 'products' ? selectedProducts : undefined,
      tiers: customerTiers,
      tags: customerTags ? customerTags.split(',').map(tag => tag.trim()) : undefined,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      active: isActive,
      customerMessage
    }

    if (editingRule) {
      setRules(rules.map(rule => rule.id === editingRule.id ? { ...newRule, id: editingRule.id } : rule))
      setEditingRule(null)
    } else {
      setRules([...rules, newRule])
    }

    resetForm()
    setShowCreateModal(false)
  }

  const resetForm = () => {
    setRuleName('')
    setRuleDescription('')
    setRuleType('earning_boost')
    setMultiplier('2')
    setDiscountType('percentage')
    setDiscountValue('20')
    setApplicability('all_products')
    setSelectedCollections([])
    setSelectedProducts([])
    setCustomerTiers([])
    setCustomerTags('')
    setStartDate(new Date())
    setEndDate(new Date())
    setIsActive(true)
    setCustomerMessage('')
  }

  const handleEditRule = (rule) => {
    setEditingRule(rule)
    setRuleName(rule.name)
    setRuleDescription(rule.description)
    setRuleType(rule.type)
    setMultiplier(rule.multiplier?.toString() || '2')
    setDiscountType(rule.discountType || 'percentage')
    setDiscountValue(rule.discountValue?.toString() || '20')
    setApplicability(rule.applicability)
    setSelectedCollections(rule.collections || [])
    setSelectedProducts(rule.products || [])
    setCustomerTiers(rule.tiers || [])
    setCustomerTags(rule.tags?.join(', ') || '')
    setStartDate(new Date(rule.startDate))
    setEndDate(new Date(rule.endDate))
    setIsActive(rule.active)
    setCustomerMessage(rule.customerMessage || '')
    setShowCreateModal(true)
  }

  const handleDeleteRule = (ruleId) => {
    setRules(rules.filter(rule => rule.id !== ruleId))
  }

  const toggleRuleStatus = (ruleId) => {
    setRules(rules.map(rule => 
      rule.id === ruleId ? { ...rule, active: !rule.active } : rule
    ))
  }

  const renderRuleItem = (rule) => {
    const { id, name, description, type, active, startDate, endDate } = rule
    
    const typeLabels = {
      earning_boost: 'Earning Boost',
      redemption_restriction: 'Redemption Restriction',
      exclusive_offer: 'Exclusive Offer',
      tier_bonus: 'Tier Bonus'
    }

    const typeColors = {
      earning_boost: 'success',
      redemption_restriction: 'warning',
      exclusive_offer: 'info',
      tier_bonus: 'attention'
    }

    return (
      <ResourceItem
        id={id}
        media={<Avatar customer size="medium" name={name} />}
        accessibilityLabel={`Rule ${name}`}
        shortcutActions={[
          { content: 'Edit', onAction: () => handleEditRule(rule) },
          { content: active ? 'Disable' : 'Enable', onAction: () => toggleRuleStatus(id) },
          { content: 'Delete', onAction: () => handleDeleteRule(id), destructive: true }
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
                <Badge status={typeColors[type]}>
                  {typeLabels[type]}
                </Badge>
              </Stack>
              <Text variant="bodySm" color="subdued">
                {description}
              </Text>
              <Text variant="bodySm" color="subdued">
                {startDate} to {endDate}
              </Text>
              {rule.multiplier && (
                <Text variant="bodySm">
                  {rule.multiplier}× points multiplier
                </Text>
              )}
              {rule.discountValue && (
                <Text variant="bodySm">
                  {rule.discountType === 'percentage' ? `${rule.discountValue}%` : `$${rule.discountValue}`} discount
                </Text>
              )}
              {rule.collections && (
                <Text variant="bodySm">
                  Collections: {rule.collections.join(', ')}
                </Text>
              )}
              {rule.tiers && (
                <Text variant="bodySm">
                  Tiers: {rule.tiers.join(', ')}
                </Text>
              )}
            </Stack>
          </Stack.Item>
        </Stack>
      </ResourceItem>
    )
  }

  const renderCreateRuleModal = () => (
    <Modal
      open={showCreateModal}
      onClose={() => {
        setShowCreateModal(false)
        setEditingRule(null)
        resetForm()
      }}
      title={editingRule ? 'Edit Rule' : 'Create New Rule'}
      primaryAction={{
        content: editingRule ? 'Update Rule' : 'Create Rule',
        onAction: handleCreateRule,
        disabled: !ruleName
      }}
      secondaryActions={[
        {
          content: 'Cancel',
          onAction: () => {
            setShowCreateModal(false)
            setEditingRule(null)
            resetForm()
          }
        }
      ]}
      large
    >
      <Modal.Section>
        <FormLayout>
          <TextField
            label="Rule name"
            value={ruleName}
            onChange={setRuleName}
            placeholder="e.g., Double Points Summer Sale"
          />
          
          <TextField
            label="Description"
            value={ruleDescription}
            onChange={setRuleDescription}
            multiline={2}
            placeholder="Internal description of this rule"
          />
          
          <Select
            label="Rule type"
            options={ruleTypeOptions}
            value={ruleType}
            onChange={setRuleType}
          />
          
          {ruleType === 'earning_boost' && (
            <TextField
              label="Points multiplier"
              value={multiplier}
              onChange={setMultiplier}
              type="number"
              min="1"
              step="0.1"
              suffix="×"
            />
          )}
          
          {ruleType === 'exclusive_offer' && (
            <>
              <Select
                label="Discount type"
                options={discountTypeOptions}
                value={discountType}
                onChange={setDiscountType}
              />
              
              {discountType !== 'free_shipping' && discountType !== 'bxgy' && (
                <TextField
                  label="Discount value"
                  value={discountValue}
                  onChange={setDiscountValue}
                  type="number"
                  min="0"
                  suffix={discountType === 'percentage' ? '%' : '$'}
                />
              )}
            </>
          )}
          
          <Divider />
          
          <Select
            label="Apply to"
            options={applicabilityOptions}
            value={applicability}
            onChange={setApplicability}
          />
          
          {applicability === 'collections' && (
            <div>
              <Text variant="bodyMd">Selected Collections</Text>
              <Text variant="bodySm" color="subdued">
                Select collections this rule applies to
              </Text>
              <Button outline onClick={() => console.log('Select collections')}>
                Select Collections
              </Button>
            </div>
          )}
          
          {applicability === 'products' && (
            <div>
              <Text variant="bodyMd">Selected Products</Text>
              <Text variant="bodySm" color="subdued">
                Select products this rule applies to
              </Text>
              <Button outline onClick={() => console.log('Select products')}>
                Select Products
              </Button>
            </div>
          )}
          
          {applicability === 'tags' && (
            <TextField
              label="Product tags"
              value={customerTags}
              onChange={setCustomerTags}
              placeholder="tag1, tag2, tag3"
              helpText="Comma-separated list of product tags"
            />
          )}
          
          <Divider />
          
          <ChoiceList
            title="Customer tiers (optional)"
            choices={tierOptions}
            selected={customerTiers}
            onChange={setCustomerTiers}
            allowMultiple
          />
          
          <Divider />
          
          <Text variant="headingMd">Schedule</Text>
          
          <Popover
            active={datePickerActive}
            activator={
              <Button
                icon={CalendarIcon}
                onClick={() => setDatePickerActive(!datePickerActive)}
              >
                {startDate.toDateString()} - {endDate.toDateString()}
              </Button>
            }
            onClose={() => setDatePickerActive(false)}
          >
            <DatePicker
              month={startDate.getMonth()}
              year={startDate.getFullYear()}
              selected={{ start: startDate, end: endDate }}
              onMonthChange={(month, year) => {
                setStartDate(new Date(year, month, startDate.getDate()))
              }}
              allowRange
            />
          </Popover>
          
          <Checkbox
            label="Rule is active"
            checked={isActive}
            onChange={setIsActive}
          />
          
          <TextField
            label="Customer message"
            value={customerMessage}
            onChange={setCustomerMessage}
            placeholder="Message shown to customers when this rule applies"
            helpText="This message will be displayed to customers in widgets and checkout"
          />
        </FormLayout>
      </Modal.Section>
    </Modal>
  )

  const activeRules = rules.filter(rule => rule.active)
  const inactiveRules = rules.filter(rule => !rule.active)

  return (
    <Page
      title="Rules & Promotions"
      subtitle="Create targeted campaigns and special offers"
      primaryAction={{
        content: 'Create Rule',
        icon: PlusIcon,
        onAction: () => setShowCreateModal(true)
      }}
    >
      <Layout>
        <Layout.Section>
          <Banner status="info">
            <p>
              Create targeted earning boosts, redemption restrictions, and exclusive offers. These rules work separately from your base Points & Tiers configuration.
            </p>
          </Banner>
        </Layout.Section>

        {/* Active Rules */}
        <Layout.Section>
          <Card
            title={`Active Rules (${activeRules.length})`}
            sectioned
            actions={[
              { content: 'Bulk Actions', onAction: () => console.log('Bulk actions') }
            ]}
          >
            {activeRules.length > 0 ? (
              <ResourceList
                resourceName={{ singular: 'rule', plural: 'rules' }}
                items={activeRules}
                renderItem={renderRuleItem}
              />
            ) : (
              <EmptyState
                heading="No active rules"
                action={{
                  content: 'Create your first rule',
                  onAction: () => setShowCreateModal(true)
                }}
                image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
              >
                <p>Create targeted campaigns to boost engagement and sales.</p>
              </EmptyState>
            )}
          </Card>
        </Layout.Section>

        {/* Inactive Rules */}
        {inactiveRules.length > 0 && (
          <Layout.Section>
            <Card title={`Inactive Rules (${inactiveRules.length})`} sectioned>
              <ResourceList
                resourceName={{ singular: 'rule', plural: 'rules' }}
                items={inactiveRules}
                renderItem={renderRuleItem}
              />
            </Card>
          </Layout.Section>
        )}

        {/* Performance Metrics */}
        <Layout.Section>
          <Card title="Rule Performance" sectioned>
            <Banner status="warning">
              <p>
                Rule performance tracking will be available once you have active rules with customer interactions.
              </p>
            </Banner>
            
            <div style={{ marginTop: '1rem' }}>
              <Text variant="bodyMd" color="subdued">
                Track how your rules are performing:
              </Text>
              <ul style={{ marginLeft: '1rem', marginTop: '0.5rem' }}>
                <li>Points issued through earning boosts</li>
                <li>Redemptions affected by restrictions</li>
                <li>Revenue from exclusive offers</li>
                <li>Customer engagement metrics</li>
              </ul>
            </div>
          </Card>
        </Layout.Section>

        {/* Quick Templates */}
        <Layout.Section>
          <Card title="Rule Templates" sectioned>
            <Text variant="bodyMd" color="subdued">
              Get started quickly with pre-built rule templates
            </Text>
            
            <Stack spacing="tight" vertical>
              <Button 
                outline 
                onClick={() => {
                  setRuleType('earning_boost')
                  setRuleName('Weekend Double Points')
                  setMultiplier('2')
                  setShowCreateModal(true)
                }}
              >
                Weekend Double Points
              </Button>
              <Button 
                outline
                onClick={() => {
                  setRuleType('exclusive_offer')
                  setRuleName('VIP Member Discount')
                  setDiscountType('percentage')
                  setDiscountValue('15')
                  setCustomerTiers(['vip'])
                  setShowCreateModal(true)
                }}
              >
                VIP Member Exclusive Discount
              </Button>
              <Button 
                outline
                onClick={() => {
                  setRuleType('earning_boost')
                  setRuleName('New Product Launch Boost')
                  setMultiplier('3')
                  setShowCreateModal(true)
                }}
              >
                New Product Launch 3× Points
              </Button>
            </Stack>
          </Card>
        </Layout.Section>

        {renderCreateRuleModal()}
      </Layout>
    </Page>
  )
}

export default RulesPromotions