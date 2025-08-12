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
  DatePicker,
  Popover
} from '@shopify/polaris'
import { CalendarIcon, ExportIcon, SearchIcon, ViewIcon } from '@shopify/polaris-icons'

function Transactions() {
  const [searchValue, setSearchValue] = useState('')
  const [selectedEventType, setSelectedEventType] = useState('')
  const [selectedRule, setSelectedRule] = useState('')
  const [dateRange, setDateRange] = useState({ start: null, end: null })
  const [datePickerActive, setDatePickerActive] = useState(false)
  const [sortValue, setSortValue] = useState('date_desc')
  const [currentPage, setCurrentPage] = useState(1)
  const [showTransactionDetails, setShowTransactionDetails] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState(null)

  const [transactions, setTransactions] = useState([
    {
      id: '1',
      date: '2024-01-15 14:32:15',
      customer: 'Sarah Johnson',
      customerId: '1',
      customerEmail: 'sarah.j@email.com',
      eventType: 'earned',
      points: 45,
      description: 'Order #1234 - $45.00 purchase',
      rule: 'Base Earn Rate',
      orderId: '1234',
      orderTotal: 45.00,
      tier: 'Gold',
      multiplier: 1.5,
      status: 'completed'
    },
    {
      id: '2',
      date: '2024-01-15 12:18:42',
      customer: 'Michael Chen',
      customerId: '2',
      customerEmail: 'michael.chen@email.com',
      eventType: 'redeemed',
      points: -100,
      description: 'Redeemed $1.00 discount on order #1233',
      rule: 'Standard Redemption',
      orderId: '1233',
      orderTotal: 25.00,
      tier: 'Silver',
      multiplier: null,
      status: 'completed'
    },
    {
      id: '3',
      date: '2024-01-14 16:45:21',
      customer: 'Emily Rodriguez',
      customerId: '3',
      customerEmail: 'emily.r@email.com',
      eventType: 'earned',
      points: 134,
      description: 'Order #1232 - $67.00 (2× Summer Promotion)',
      rule: '2× Points on Suncare',
      orderId: '1232',
      orderTotal: 67.00,
      tier: 'VIP',
      multiplier: 4.0, // VIP 2× + Summer promotion 2×
      status: 'completed'
    },
    {
      id: '4',
      date: '2024-01-14 10:22:33',
      customer: 'David Thompson',
      customerId: '4',
      customerEmail: 'david.t@email.com',
      eventType: 'adjust',
      points: 50,
      description: 'Customer service credit - Delivery issue',
      rule: 'Manual Adjustment',
      orderId: null,
      orderTotal: null,
      tier: 'Bronze',
      multiplier: null,
      status: 'completed',
      adjustedBy: 'Admin User'
    },
    {
      id: '5',
      date: '2024-01-13 09:15:08',
      customer: 'Sarah Johnson',
      customerId: '1',
      customerEmail: 'sarah.j@email.com',
      eventType: 'expired',
      points: -200,
      description: 'Points expired after 12 months',
      rule: 'Expiry Rule',
      orderId: null,
      orderTotal: null,
      tier: 'Gold',
      multiplier: null,
      status: 'completed'
    },
    {
      id: '6',
      date: '2024-01-12 15:30:45',
      customer: 'Emily Rodriguez',
      customerId: '3',
      customerEmail: 'emily.r@email.com',
      eventType: 'earned',
      points: 89,
      description: 'Order #1228 - $89.00 purchase',
      rule: 'Base Earn Rate',
      orderId: '1228',
      orderTotal: 89.00,
      tier: 'VIP',
      multiplier: 2.0,
      status: 'pending'
    }
  ])

  const eventTypeOptions = [
    { label: 'All events', value: '' },
    { label: 'Points Earned', value: 'earned' },
    { label: 'Points Redeemed', value: 'redeemed' },
    { label: 'Manual Adjustment', value: 'adjust' },
    { label: 'Points Expired', value: 'expired' },
    { label: 'Refund Deduction', value: 'refund' }
  ]

  const ruleOptions = [
    { label: 'All rules', value: '' },
    { label: 'Base Earn Rate', value: 'Base Earn Rate' },
    { label: 'Standard Redemption', value: 'Standard Redemption' },
    { label: '2× Points on Suncare', value: '2× Points on Suncare' },
    { label: 'Manual Adjustment', value: 'Manual Adjustment' },
    { label: 'Expiry Rule', value: 'Expiry Rule' }
  ]

  const sortOptions = [
    { label: 'Date (Newest First)', value: 'date_desc' },
    { label: 'Date (Oldest First)', value: 'date_asc' },
    { label: 'Points (High to Low)', value: 'points_desc' },
    { label: 'Points (Low to High)', value: 'points_asc' },
    { label: 'Customer Name A-Z', value: 'customer_asc' },
    { label: 'Customer Name Z-A', value: 'customer_desc' }
  ]

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.customer.toLowerCase().includes(searchValue.toLowerCase()) ||
                         transaction.customerEmail.toLowerCase().includes(searchValue.toLowerCase()) ||
                         transaction.orderId?.includes(searchValue) ||
                         transaction.description.toLowerCase().includes(searchValue.toLowerCase())
    
    const matchesEventType = !selectedEventType || transaction.eventType === selectedEventType
    const matchesRule = !selectedRule || transaction.rule === selectedRule
    
    // Date range filtering would go here
    
    return matchesSearch && matchesEventType && matchesRule
  })

  const handleViewTransaction = (transaction) => {
    setSelectedTransaction(transaction)
    setShowTransactionDetails(true)
  }

  const handleExportTransactions = () => {
    console.log('Exporting transactions...')
  }

  const getEventTypeColor = (eventType) => {
    switch (eventType) {
      case 'earned':
        return 'success'
      case 'redeemed':
        return 'warning'
      case 'adjust':
        return 'info'
      case 'expired':
        return 'critical'
      case 'refund':
        return 'critical'
      default:
        return 'subdued'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'success'
      case 'pending':
        return 'warning'
      case 'failed':
        return 'critical'
      default:
        return 'subdued'
    }
  }

  const renderTransactionItem = (transaction) => {
    const { 
      id, date, customer, eventType, points, description, rule, orderId, tier, status 
    } = transaction

    return (
      <ResourceItem
        id={id}
        media={<Avatar customer size="medium" name={customer} />}
        accessibilityLabel={`Transaction ${id}`}
        shortcutActions={[
          { content: 'View Details', onAction: () => handleViewTransaction(transaction) },
          { content: 'View Customer', onAction: () => console.log('View customer', customer) },
          ...(orderId ? [{ content: 'View Order', onAction: () => console.log('View order', orderId) }] : [])
        ]}
      >
        <Stack>
          <Stack.Item fill>
            <Stack vertical spacing="tight">
              <Stack alignment="center">
                <Text variant="bodyMd" fontWeight="bold">
                  {customer}
                </Text>
                <Badge status={getEventTypeColor(eventType)}>
                  {eventType.charAt(0).toUpperCase() + eventType.slice(1)}
                </Badge>
                <Badge status={getStatusColor(status)}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Badge>
              </Stack>
              
              <Text variant="bodySm" color="subdued">
                {date}
              </Text>
              
              <Stack alignment="center">
                <Text 
                  variant="bodyMd" 
                  color={points > 0 ? 'success' : 'critical'}
                  fontWeight="semibold"
                >
                  {points > 0 ? `+${points}` : points} points
                </Text>
                <Badge size="small">{tier}</Badge>
              </Stack>
              
              <Text variant="bodySm">
                {description}
              </Text>
              
              <Stack spacing="tight">
                <Text variant="bodySm" color="subdued">
                  Rule: <Text fontWeight="semibold">{rule}</Text>
                </Text>
                {orderId && (
                  <Text variant="bodySm" color="subdued">
                    Order: <Text fontWeight="semibold">#{orderId}</Text>
                  </Text>
                )}
              </Stack>
            </Stack>
          </Stack.Item>
        </Stack>
      </ResourceItem>
    )
  }

  const renderTransactionDetailsModal = () => {
    if (!selectedTransaction) return null

    return (
      <Modal
        open={showTransactionDetails}
        onClose={() => {
          setShowTransactionDetails(false)
          setSelectedTransaction(null)
        }}
        title={`Transaction Details - ${selectedTransaction.id}`}
        large
      >
        <Modal.Section>
          <Layout>
            <Layout.Section oneHalf>
              <Card title="Transaction Information" sectioned>
                <Stack vertical spacing="loose">
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Transaction ID</Text>
                    <Text variant="bodyMd">{selectedTransaction.id}</Text>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Date & Time</Text>
                    <Text variant="bodyMd">{selectedTransaction.date}</Text>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Event Type</Text>
                    <Badge status={getEventTypeColor(selectedTransaction.eventType)}>
                      {selectedTransaction.eventType.charAt(0).toUpperCase() + selectedTransaction.eventType.slice(1)}
                    </Badge>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Points</Text>
                    <Text 
                      variant="headingMd" 
                      color={selectedTransaction.points > 0 ? 'success' : 'critical'}
                    >
                      {selectedTransaction.points > 0 ? `+${selectedTransaction.points}` : selectedTransaction.points}
                    </Text>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Rule Applied</Text>
                    <Text variant="bodyMd">{selectedTransaction.rule}</Text>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Status</Text>
                    <Badge status={getStatusColor(selectedTransaction.status)}>
                      {selectedTransaction.status.charAt(0).toUpperCase() + selectedTransaction.status.slice(1)}
                    </Badge>
                  </div>
                </Stack>
              </Card>
            </Layout.Section>
            
            <Layout.Section oneHalf>
              <Card title="Customer Information" sectioned>
                <Stack vertical spacing="loose">
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Customer</Text>
                    <Text variant="bodyMd">{selectedTransaction.customer}</Text>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Email</Text>
                    <Text variant="bodyMd">{selectedTransaction.customerEmail}</Text>
                  </div>
                  <div>
                    <Text variant="bodyMd" fontWeight="semibold">Tier at Transaction</Text>
                    <Badge>{selectedTransaction.tier}</Badge>
                  </div>
                  {selectedTransaction.multiplier && (
                    <div>
                      <Text variant="bodyMd" fontWeight="semibold">Points Multiplier</Text>
                      <Text variant="bodyMd">{selectedTransaction.multiplier}×</Text>
                    </div>
                  )}
                  {selectedTransaction.adjustedBy && (
                    <div>
                      <Text variant="bodyMd" fontWeight="semibold">Adjusted By</Text>
                      <Text variant="bodyMd">{selectedTransaction.adjustedBy}</Text>
                    </div>
                  )}
                </Stack>
              </Card>
              
              {selectedTransaction.orderId && (
                <Card title="Order Information" sectioned>
                  <Stack vertical spacing="loose">
                    <div>
                      <Text variant="bodyMd" fontWeight="semibold">Order ID</Text>
                      <Text variant="bodyMd">#{selectedTransaction.orderId}</Text>
                    </div>
                    <div>
                      <Text variant="bodyMd" fontWeight="semibold">Order Total</Text>
                      <Text variant="bodyMd">${selectedTransaction.orderTotal?.toFixed(2)}</Text>
                    </div>
                    <Button outline onClick={() => console.log('View order', selectedTransaction.orderId)}>
                      View Order in Shopify
                    </Button>
                  </Stack>
                </Card>
              )}
            </Layout.Section>
          </Layout>
        </Modal.Section>
        
        <Modal.Section>
          <Card title="Description" sectioned>
            <Text variant="bodyMd">{selectedTransaction.description}</Text>
          </Card>
        </Modal.Section>
      </Modal>
    )
  }

  const filterMarkup = (
    <Filters
      queryValue={searchValue}
      queryPlaceholder="Search transactions, customers, or orders"
      onQueryChange={setSearchValue}
      onQueryClear={() => setSearchValue('')}
      filters={[
        {
          key: 'eventType',
          label: 'Event Type',
          filter: (
            <Select
              options={eventTypeOptions}
              value={selectedEventType}
              onChange={setSelectedEventType}
            />
          ),
          shortcut: true
        },
        {
          key: 'rule',
          label: 'Rule',
          filter: (
            <Select
              options={ruleOptions}
              value={selectedRule}
              onChange={setSelectedRule}
            />
          ),
          shortcut: true
        },
        {
          key: 'dateRange',
          label: 'Date Range',
          filter: (
            <Popover
              active={datePickerActive}
              activator={
                <Button onClick={() => setDatePickerActive(!datePickerActive)}>
                  Select Date Range
                </Button>
              }
              onClose={() => setDatePickerActive(false)}
            >
              <DatePicker
                month={new Date().getMonth()}
                year={new Date().getFullYear()}
                selected={dateRange}
                onMonthChange={() => {}}
                allowRange
              />
            </Popover>
          ),
          shortcut: false
        }
      ]}
      appliedFilters={[]}
      onClearAll={() => {
        setSearchValue('')
        setSelectedEventType('')
        setSelectedRule('')
        setDateRange({ start: null, end: null })
      }}
    />
  )

  // Calculate summary statistics
  const totalPointsIssued = transactions
    .filter(t => t.points > 0)
    .reduce((sum, t) => sum + t.points, 0)
  
  const totalPointsRedeemed = Math.abs(transactions
    .filter(t => t.points < 0 && t.eventType === 'redeemed')
    .reduce((sum, t) => sum + t.points, 0))
  
  const totalTransactions = transactions.length
  
  const pendingTransactions = transactions.filter(t => t.status === 'pending').length

  return (
    <Page
      title="Transactions (Points Ledger)"
      subtitle="Full audit log of points flow"
      primaryAction={{
        content: 'Export CSV',
        icon: ExportIcon,
        onAction: handleExportTransactions
      }}
    >
      <Layout>
        <Layout.Section>
          <Banner status="info">
            <p>
              Complete audit trail of all points transactions. Filter by date, event type, rule, or customer to analyze points flow.
            </p>
          </Banner>
        </Layout.Section>

        {/* Summary Stats */}
        <Layout.Section>
          <Layout>
            <Layout.Section oneQuarter>
              <Card sectioned>
                <Text variant="headingMd">Total Points Issued</Text>
                <Text variant="headingLg" color="success">
                  +{totalPointsIssued.toLocaleString()}
                </Text>
              </Card>
            </Layout.Section>
            
            <Layout.Section oneQuarter>
              <Card sectioned>
                <Text variant="headingMd">Total Points Redeemed</Text>
                <Text variant="headingLg" color="critical">
                  -{totalPointsRedeemed.toLocaleString()}
                </Text>
              </Card>
            </Layout.Section>
            
            <Layout.Section oneQuarter>
              <Card sectioned>
                <Text variant="headingMd">Total Transactions</Text>
                <Text variant="headingLg">{totalTransactions.toLocaleString()}</Text>
              </Card>
            </Layout.Section>
            
            <Layout.Section oneQuarter>
              <Card sectioned>
                <Text variant="headingMd">Pending Transactions</Text>
                <Text variant="headingLg">{pendingTransactions}</Text>
              </Card>
            </Layout.Section>
          </Layout>
        </Layout.Section>

        {/* Transactions List */}
        <Layout.Section>
          <Card>
            {filterMarkup}
            
            <ResourceList
              resourceName={{ singular: 'transaction', plural: 'transactions' }}
              items={filteredTransactions}
              renderItem={renderTransactionItem}
              sortOptions={sortOptions}
              sortValue={sortValue}
              onSortChange={setSortValue}
              hasMoreItems={false}
              loading={false}
              emptyState={
                <EmptyState
                  heading="No transactions found"
                  action={{
                    content: 'Clear filters',
                    onAction: () => {
                      setSearchValue('')
                      setSelectedEventType('')
                      setSelectedRule('')
                      setDateRange({ start: null, end: null })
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

        {/* Quick Insights */}
        <Layout.Section>
          <Card title="Quick Insights" sectioned>
            <Layout>
              <Layout.Section oneHalf>
                <Text variant="headingMd">Top Earning Rules</Text>
                <Stack vertical spacing="tight">
                  <Stack alignment="center">
                    <Stack.Item fill>
                      <Text variant="bodyMd">Base Earn Rate</Text>
                    </Stack.Item>
                    <Text variant="bodyMd" fontWeight="semibold">2,450 points</Text>
                  </Stack>
                  <Stack alignment="center">
                    <Stack.Item fill>
                      <Text variant="bodyMd">2× Points on Suncare</Text>
                    </Stack.Item>
                    <Text variant="bodyMd" fontWeight="semibold">670 points</Text>
                  </Stack>
                  <Stack alignment="center">
                    <Stack.Item fill>
                      <Text variant="bodyMd">Manual Adjustments</Text>
                    </Stack.Item>
                    <Text variant="bodyMd" fontWeight="semibold">150 points</Text>
                  </Stack>
                </Stack>
              </Layout.Section>
              
              <Layout.Section oneHalf>
                <Text variant="headingMd">Recent Activity</Text>
                <Text variant="bodyMd" color="subdued">
                  • 15 transactions today<br/>
                  • 67 transactions this week<br/>
                  • 289 transactions this month<br/>
                  • 1 failed transaction needs review
                </Text>
              </Layout.Section>
            </Layout>
          </Card>
        </Layout.Section>

        {renderTransactionDetailsModal()}
      </Layout>
    </Page>
  )
}

export default Transactions