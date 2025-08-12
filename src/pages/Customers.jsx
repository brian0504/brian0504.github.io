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
  Modal,
  Filters,
  Pagination,
  DataTable,
  Banner,
  Tabs,
  EmptyState,
  Popover,
  ActionList
} from '@shopify/polaris'
import { SearchIcon, ExportIcon, ImportIcon, EditIcon, ViewIcon } from '@shopify/polaris-icons'

function Customers() {
  const [selectedCustomers, setSelectedCustomers] = useState([])
  const [searchValue, setSearchValue] = useState('')
  const [selectedTier, setSelectedTier] = useState('')
  const [pointsRange, setPointsRange] = useState('')
  const [sortValue, setSortValue] = useState('name_asc')
  const [currentPage, setCurrentPage] = useState(1)
  const [showBulkActions, setShowBulkActions] = useState(false)
  const [showAdjustModal, setShowAdjustModal] = useState(false)
  const [showCustomerDetails, setShowCustomerDetails] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [adjustmentType, setAdjustmentType] = useState('add')
  const [adjustmentPoints, setAdjustmentPoints] = useState('')
  const [adjustmentReason, setAdjustmentReason] = useState('')
  const [newTier, setNewTier] = useState('')

  const [customers, setCustomers] = useState([
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      tier: 'Gold',
      points: 2450,
      lifetimeSpent: 3200,
      orders: 12,
      joinDate: '2023-03-15',
      lastActivity: '2024-01-15',
      tags: ['VIP', 'Newsletter']
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      tier: 'Silver',
      points: 890,
      lifetimeSpent: 1250,
      orders: 8,
      joinDate: '2023-07-22',
      lastActivity: '2024-01-12',
      tags: ['Newsletter']
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      email: 'emily.r@email.com',
      tier: 'VIP',
      points: 5670,
      lifetimeSpent: 8900,
      orders: 28,
      joinDate: '2022-11-08',
      lastActivity: '2024-01-14',
      tags: ['VIP', 'Influencer', 'Newsletter']
    },
    {
      id: '4',
      name: 'David Thompson',
      email: 'david.t@email.com',
      tier: 'Bronze',
      points: 120,
      lifetimeSpent: 180,
      orders: 2,
      joinDate: '2024-01-05',
      lastActivity: '2024-01-10',
      tags: ['New Customer']
    }
  ])

  const [customerTransactions, setCustomerTransactions] = useState([
    {
      id: '1',
      date: '2024-01-15',
      type: 'earned',
      points: 45,
      description: 'Order #1234 - $45.00',
      orderId: '1234'
    },
    {
      id: '2',
      date: '2024-01-10',
      type: 'redeemed',
      points: -100,
      description: 'Redeemed $1.00 discount',
      orderId: '1230'
    },
    {
      id: '3',
      date: '2024-01-05',
      type: 'earned',
      points: 67,
      description: 'Order #1225 - $67.00',
      orderId: '1225'
    },
    {
      id: '4',
      date: '2023-12-28',
      type: 'bonus',
      points: 200,
      description: 'Holiday bonus points',
      orderId: null
    }
  ])

  const tierOptions = [
    { label: 'All tiers', value: '' },
    { label: 'Bronze', value: 'Bronze' },
    { label: 'Silver', value: 'Silver' },
    { label: 'Gold', value: 'Gold' },
    { label: 'VIP', value: 'VIP' }
  ]

  const pointsRangeOptions = [
    { label: 'All ranges', value: '' },
    { label: '0-99 points', value: '0-99' },
    { label: '100-499 points', value: '100-499' },
    { label: '500-999 points', value: '500-999' },
    { label: '1000+ points', value: '1000+' }
  ]

  const sortOptions = [
    { label: 'Name A-Z', value: 'name_asc' },
    { label: 'Name Z-A', value: 'name_desc' },
    { label: 'Points (High to Low)', value: 'points_desc' },
    { label: 'Points (Low to High)', value: 'points_asc' },
    { label: 'Recent Activity', value: 'activity_desc' },
    { label: 'Join Date (Newest)', value: 'join_desc' }
  ]

  const adjustmentTypeOptions = [
    { label: 'Add points', value: 'add' },
    { label: 'Subtract points', value: 'subtract' },
    { label: 'Set points to', value: 'set' }
  ]

  const newTierOptions = [
    { label: 'Bronze', value: 'Bronze' },
    { label: 'Silver', value: 'Silver' },
    { label: 'Gold', value: 'Gold' },
    { label: 'VIP', value: 'VIP' }
  ]

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchValue.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchValue.toLowerCase())
    const matchesTier = !selectedTier || customer.tier === selectedTier
    const matchesPoints = !pointsRange || (() => {
      const [min, max] = pointsRange.split('-').map(n => parseInt(n) || Infinity)
      return customer.points >= min && (max === Infinity || customer.points <= max)
    })()
    
    return matchesSearch && matchesTier && matchesPoints
  })

  const handleCustomerSelect = (customerId) => {
    const isSelected = selectedCustomers.includes(customerId)
    if (isSelected) {
      setSelectedCustomers(selectedCustomers.filter(id => id !== customerId))
    } else {
      setSelectedCustomers([...selectedCustomers, customerId])
    }
  }

  const handleSelectAllCustomers = () => {
    if (selectedCustomers.length === filteredCustomers.length) {
      setSelectedCustomers([])
    } else {
      setSelectedCustomers(filteredCustomers.map(customer => customer.id))
    }
  }

  const handleAdjustPoints = () => {
    // Logic to adjust points for selected customer
    console.log('Adjusting points:', { adjustmentType, adjustmentPoints, adjustmentReason })
    setShowAdjustModal(false)
    setAdjustmentPoints('')
    setAdjustmentReason('')
  }

  const handleChangeTier = () => {
    // Logic to change tier for selected customer
    console.log('Changing tier to:', newTier)
    if (selectedCustomer && newTier) {
      setCustomers(customers.map(customer => 
        customer.id === selectedCustomer.id 
          ? { ...customer, tier: newTier }
          : customer
      ))
    }
    setNewTier('')
  }

  const handleViewCustomer = (customer) => {
    setSelectedCustomer(customer)
    setShowCustomerDetails(true)
  }

  const handleExportCustomers = () => {
    console.log('Exporting customers...')
  }

  const renderCustomerItem = (customer) => {
    const { id, name, email, tier, points, lifetimeSpent, orders, lastActivity, tags } = customer
    
    const tierColors = {
      Bronze: 'subdued',
      Silver: 'info',
      Gold: 'warning',
      VIP: 'success'
    }

    return (
      <ResourceItem
        id={id}
        media={<Avatar customer size="medium" name={name} />}
        accessibilityLabel={`Customer ${name}`}
        selected={selectedCustomers.includes(id)}
        onSelection={() => handleCustomerSelect(id)}
        shortcutActions={[
          { content: 'View Details', onAction: () => handleViewCustomer(customer) },
          { content: 'Adjust Points', onAction: () => {
            setSelectedCustomer(customer)
            setShowAdjustModal(true)
          }},
          { content: 'Change Tier', onAction: () => {
            setSelectedCustomer(customer)
            console.log('Change tier for', name)
          }}
        ]}
      >
        <Stack>
          <Stack.Item fill>
            <Stack vertical spacing="tight">
              <Stack alignment="center">
                <Text variant="bodyMd" fontWeight="bold">
                  {name}
                </Text>
                <Badge status={tierColors[tier]}>
                  {tier}
                </Badge>
              </Stack>
              <Text variant="bodySm" color="subdued">
                {email}
              </Text>
              <Stack spacing="tight">
                <Text variant="bodySm">
                  <Text fontWeight="semibold">{points.toLocaleString()}</Text> points
                </Text>
                <Text variant="bodySm">
                  <Text fontWeight="semibold">${lifetimeSpent.toLocaleString()}</Text> lifetime
                </Text>
                <Text variant="bodySm">
                  <Text fontWeight="semibold">{orders}</Text> orders
                </Text>
              </Stack>
              <Text variant="bodySm" color="subdued">
                Last active: {lastActivity}
              </Text>
              {tags.length > 0 && (
                <Stack spacing="tight">
                  {tags.map((tag, index) => (
                    <Badge key={index} size="small">{tag}</Badge>
                  ))}
                </Stack>
              )}
            </Stack>
          </Stack.Item>
        </Stack>
      </ResourceItem>
    )
  }

  const renderCustomerDetailsModal = () => {
    if (!selectedCustomer) return null

    const transactionRows = customerTransactions.map(transaction => [
      transaction.date,
      transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1),
      transaction.points > 0 ? `+${transaction.points}` : transaction.points.toString(),
      transaction.description,
      transaction.orderId ? (
        <Button plain onClick={() => console.log('View order', transaction.orderId)}>
          #{transaction.orderId}
        </Button>
      ) : '-'
    ])

    return (
      <Modal
        open={showCustomerDetails}
        onClose={() => {
          setShowCustomerDetails(false)
          setSelectedCustomer(null)
        }}
        title={`Customer Details - ${selectedCustomer.name}`}
        large
      >
        <Modal.Section>
          <Layout>
            <Layout.Section oneThird>
              <Card title="Customer Information" sectioned>
                <Stack vertical spacing="loose">
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Name</Text>
                    <Text variant="bodyMd">{selectedCustomer.name}</Text>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Email</Text>
                    <Text variant="bodyMd">{selectedCustomer.email}</Text>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Current Tier</Text>
                    <Badge status={selectedCustomer.tier === 'VIP' ? 'success' : 'info'}>
                      {selectedCustomer.tier}
                    </Badge>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Join Date</Text>
                    <Text variant="bodyMd">{selectedCustomer.joinDate}</Text>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Tags</Text>
                    <Stack spacing="tight">
                      {selectedCustomer.tags.map((tag, index) => (
                        <Badge key={index} size="small">{tag}</Badge>
                      ))}
                    </Stack>
                  </div>
                </Stack>
              </Card>
            </Layout.Section>
            
            <Layout.Section oneThird>
              <Card title="Loyalty Stats" sectioned>
                <Stack vertical spacing="loose">
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Current Points</Text>
                    <Text variant="headingMd">{selectedCustomer.points.toLocaleString()}</Text>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Lifetime Spent</Text>
                    <Text variant="headingMd">${selectedCustomer.lifetimeSpent.toLocaleString()}</Text>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Total Orders</Text>
                    <Text variant="headingMd">{selectedCustomer.orders}</Text>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Last Activity</Text>
                    <Text variant="bodyMd">{selectedCustomer.lastActivity}</Text>
                  </div>
                </Stack>
              </Card>
            </Layout.Section>
            
            <Layout.Section oneThird>
              <Card title="Quick Actions" sectioned>
                <Stack vertical spacing="tight">
                  <Button 
                    primary 
                    onClick={() => {
                      setShowCustomerDetails(false)
                      setShowAdjustModal(true)
                    }}
                  >
                    Adjust Points
                  </Button>
                  <FormLayout>
                    <Select
                      label="Change tier"
                      options={newTierOptions}
                      value={newTier}
                      onChange={setNewTier}
                    />
                    <Button onClick={handleChangeTier} disabled={!newTier}>
                      Update Tier
                    </Button>
                  </FormLayout>
                  <Button outline>Send Email</Button>
                  <Button outline>View Orders</Button>
                </Stack>
              </Card>
            </Layout.Section>
          </Layout>
        </Modal.Section>
        
        <Modal.Section>
          <Card title="Points Transaction History" sectioned>
            <DataTable
              columnContentTypes={['text', 'text', 'numeric', 'text', 'text']}
              headings={['Date', 'Type', 'Points', 'Description', 'Order']}
              rows={transactionRows}
            />
          </Card>
        </Modal.Section>
      </Modal>
    )
  }

  const renderAdjustPointsModal = () => (
    <Modal
      open={showAdjustModal}
      onClose={() => {
        setShowAdjustModal(false)
        setSelectedCustomer(null)
        setAdjustmentPoints('')
        setAdjustmentReason('')
      }}
      title={`Adjust Points - ${selectedCustomer?.name}`}
      primaryAction={{
        content: 'Apply Adjustment',
        onAction: handleAdjustPoints,
        disabled: !adjustmentPoints || !adjustmentReason
      }}
      secondaryActions={[
        {
          content: 'Cancel',
          onAction: () => {
            setShowAdjustModal(false)
            setSelectedCustomer(null)
            setAdjustmentPoints('')
            setAdjustmentReason('')
          }
        }
      ]}
    >
      <Modal.Section>
        <FormLayout>
          <Select
            label="Adjustment type"
            options={adjustmentTypeOptions}
            value={adjustmentType}
            onChange={setAdjustmentType}
          />
          
          <TextField
            label="Points"
            value={adjustmentPoints}
            onChange={setAdjustmentPoints}
            type="number"
            min="0"
            suffix="points"
          />
          
          <TextField
            label="Reason (required)"
            value={adjustmentReason}
            onChange={setAdjustmentReason}
            placeholder="e.g., Customer service credit, Promotion bonus"
            helpText="This reason will appear in the customer's transaction history"
          />
          
          {selectedCustomer && (
            <div>
              <Text variant="bodyMd" color="subdued">
                Current balance: <Text fontWeight="semibold">{selectedCustomer.points} points</Text>
              </Text>
              {adjustmentType === 'add' && adjustmentPoints && (
                <Text variant="bodyMd" color="subdued">
                  New balance: <Text fontWeight="semibold">{selectedCustomer.points + parseInt(adjustmentPoints || '0')} points</Text>
                </Text>
              )}
              {adjustmentType === 'subtract' && adjustmentPoints && (
                <Text variant="bodyMd" color="subdued">
                  New balance: <Text fontWeight="semibold">{Math.max(0, selectedCustomer.points - parseInt(adjustmentPoints || '0'))} points</Text>
                </Text>
              )}
              {adjustmentType === 'set' && adjustmentPoints && (
                <Text variant="bodyMd" color="subdued">
                  New balance: <Text fontWeight="semibold">{adjustmentPoints} points</Text>
                </Text>
              )}
            </div>
          )}
        </FormLayout>
      </Modal.Section>
    </Modal>
  )

  const bulkActionMarkup = selectedCustomers.length > 0 && (
    <div style={{ padding: '1rem', background: '#f6f6f7', borderRadius: '4px', marginBottom: '1rem' }}>
      <Stack alignment="center">
        <Text variant="bodyMd">
          {selectedCustomers.length} customer{selectedCustomers.length === 1 ? '' : 's'} selected
        </Text>
        <ButtonGroup>
          <Button size="slim">Bulk Adjust Points</Button>
          <Button size="slim">Change Tier</Button>
          <Button size="slim">Add Tags</Button>
          <Button size="slim">Export Selected</Button>
        </ButtonGroup>
        <Button size="slim" plain onClick={() => setSelectedCustomers([])}>
          Clear selection
        </Button>
      </Stack>
    </div>
  )

  const filterMarkup = (
    <Filters
      queryValue={searchValue}
      queryPlaceholder="Search customers"
      onQueryChange={setSearchValue}
      onQueryClear={() => setSearchValue('')}
      filters={[
        {
          key: 'tier',
          label: 'Tier',
          filter: (
            <Select
              options={tierOptions}
              value={selectedTier}
              onChange={setSelectedTier}
            />
          ),
          shortcut: true
        },
        {
          key: 'points',
          label: 'Points Range',
          filter: (
            <Select
              options={pointsRangeOptions}
              value={pointsRange}
              onChange={setPointsRange}
            />
          ),
          shortcut: true
        }
      ]}
      appliedFilters={[]}
      onClearAll={() => {
        setSearchValue('')
        setSelectedTier('')
        setPointsRange('')
      }}
    />
  )

  return (
    <Page
      title="Customers"
      subtitle="CRM for loyalty program members"
      primaryAction={{
        content: 'Export Customers',
        icon: ExportIcon,
        onAction: handleExportCustomers
      }}
      secondaryActions={[
        { content: 'Import Customers', icon: ImportIcon, onAction: () => console.log('Import') }
      ]}
    >
      <Layout>
        <Layout.Section>
          <Banner status="info">
            <p>
              Manage your loyalty program members. Search, filter, adjust points, change tiers, and view detailed customer information.
            </p>
          </Banner>
        </Layout.Section>

        <Layout.Section>
          <Card>
            {filterMarkup}
            {bulkActionMarkup}
            
            <ResourceList
              resourceName={{ singular: 'customer', plural: 'customers' }}
              items={filteredCustomers}
              renderItem={renderCustomerItem}
              selectedItems={selectedCustomers}
              onSelectionChange={setSelectedCustomers}
              promotedBulkActions={[
                { content: 'Adjust points', onAction: () => console.log('Bulk adjust') },
                { content: 'Change tier', onAction: () => console.log('Bulk tier change') }
              ]}
              bulkActions={[
                { content: 'Add tags', onAction: () => console.log('Bulk add tags') },
                { content: 'Remove tags', onAction: () => console.log('Bulk remove tags') },
                { content: 'Export selected', onAction: () => console.log('Export selected') }
              ]}
              sortOptions={sortOptions}
              sortValue={sortValue}
              onSortChange={setSortValue}
              hasMoreItems={false}
              loading={false}
              emptyState={
                <EmptyState
                  heading="No customers found"
                  action={{
                    content: 'Clear filters',
                    onAction: () => {
                      setSearchValue('')
                      setSelectedTier('')
                      setPointsRange('')
                    }
                  }}
                  image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
                >
                  <p>Try adjusting your search or filter criteria.</p>
                </EmptyState>
              }
            />
            
            <div style={{ padding: '1rem', textAlign: 'center' }}>
              <Pagination
                hasPrevious={currentPage > 1}
                onPrevious={() => setCurrentPage(currentPage - 1)}
                hasNext={currentPage < 10}
                onNext={() => setCurrentPage(currentPage + 1)}
                label={`Page ${currentPage} of 10`}
              />
            </div>
          </Card>
        </Layout.Section>

        {/* Summary Stats */}
        <Layout.Section>
          <Layout>
            <Layout.Section oneQuarter>
              <Card sectioned>
                <Text variant="headingMd">Total Customers</Text>
                <Text variant="headingLg">{customers.length.toLocaleString()}</Text>
              </Card>
            </Layout.Section>
            
            <Layout.Section oneQuarter>
              <Card sectioned>
                <Text variant="headingMd">Total Points Issued</Text>
                <Text variant="headingLg">{customers.reduce((sum, c) => sum + c.points, 0).toLocaleString()}</Text>
              </Card>
            </Layout.Section>
            
            <Layout.Section oneQuarter>
              <Card sectioned>
                <Text variant="headingMd">Average Order Value</Text>
                <Text variant="headingLg">
                  ${(customers.reduce((sum, c) => sum + c.lifetimeSpent, 0) / customers.reduce((sum, c) => sum + c.orders, 0)).toFixed(2)}
                </Text>
              </Card>
            </Layout.Section>
            
            <Layout.Section oneQuarter>
              <Card sectioned>
                <Text variant="headingMd">VIP Customers</Text>
                <Text variant="headingLg">{customers.filter(c => c.tier === 'VIP').length}</Text>
              </Card>
            </Layout.Section>
          </Layout>
        </Layout.Section>

        {renderCustomerDetailsModal()}
        {renderAdjustPointsModal()}
      </Layout>
    </Page>
  )
}

export default Customers