import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import ScheduleViewingPage from '@/app/property/[id]/schedule/page'
import { fetchPropertyById, createViewing } from '@/lib/api'

// Mock next/navigation
const mockPush = vi.fn()
vi.mock('next/navigation', () => ({
  useParams: vi.fn(() => ({ id: 'prop-1' })),
  useRouter: vi.fn(() => ({
    push: mockPush,
    back: vi.fn(),
  })),
}))

// Mock lib/api
vi.mock('@/lib/api', () => ({
  fetchPropertyById: vi.fn(),
  createViewing: vi.fn(),
}))

// Mock supabase auth
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getUser: vi.fn(() => Promise.resolve({ data: { user: { id: 'user-1' } }, error: null })),
    },
  },
}))

const mockProperty = {
  id: 'prop-1',
  title: 'Luxury Villa',
  description: 'A beautiful villa',
  price: 1000000,
  priceDisplay: '$1,000,000',
  location: {
    address: '123 Test St',
    city: 'Test City',
    state: 'TS'
  },
  images: ['https://test.com/img1.jpg'],
  agent: {
    name: 'Sarah Jenkins',
    avatarUrl: 'https://test.com/avatar.jpg',
    rating: 4.9,
    isTopRated: true
  },
  beds: 4,
  baths: 3,
  area: 350,
  category: 'Buy'
}

describe('ScheduleViewingPage', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(fetchPropertyById).mockResolvedValue(mockProperty as any)
  })

  it('renders property details and schedule form', async () => {
    render(<ScheduleViewingPage />)

    await waitFor(() => {
      expect(screen.getByText('Luxury Villa')).toBeInTheDocument()
    })

    expect(screen.getByText('Schedule a Viewing')).toBeInTheDocument()
    expect(screen.getByText('123 Test St, Test City')).toBeInTheDocument()
  })

  it('allows selecting a time slot', async () => {
    render(<ScheduleViewingPage />)

    await waitFor(() => {
      expect(screen.getByText('10:00 AM')).toBeInTheDocument()
    })

    const timeButton = screen.getByText('10:00 AM')
    fireEvent.click(timeButton)

    // Check if button is selected (has zinc-900 class from our implementation)
    expect(timeButton).toHaveClass('bg-zinc-900')
  })

  it('allows entering a message', async () => {
    render(<ScheduleViewingPage />)

    await waitFor(() => {
      expect(screen.getByPlaceholderText('Any specific questions or requests?')).toBeInTheDocument()
    })

    const textarea = screen.getByPlaceholderText('Any specific questions or requests?')
    fireEvent.change(textarea, { target: { value: 'Hello agent' } })
    
    expect((textarea as HTMLTextAreaElement).value).toBe('Hello agent')
  })

  it('disables confirm button until date and time are selected', async () => {
    render(<ScheduleViewingPage />)

    await waitFor(() => {
      expect(screen.getByText('Confirm Visit')).toBeInTheDocument()
    })

    const confirmButton = screen.getByText('Confirm Visit')
    
    // Initial state (date is today by default, but time is not selected)
    expect(confirmButton).toBeDisabled()

    // Select time
    fireEvent.click(screen.getByText('10:00 AM'))
    
    expect(confirmButton).not.toBeDisabled()
  })

  it('calls createViewing and redirects on successful submission', async () => {
    vi.mocked(createViewing).mockResolvedValue({ id: 'viewing-1' } as any)

    render(<ScheduleViewingPage />)

    await waitFor(() => {
      expect(screen.getByText('Confirm Visit')).toBeInTheDocument()
    })

    // Select time
    fireEvent.click(screen.getByText('10:00 AM'))

    // Enter message
    const textarea = screen.getByPlaceholderText('Any specific questions or requests?')
    fireEvent.change(textarea, { target: { value: 'I want to see the pool' } })

    // Click confirm
    const confirmButton = screen.getByText('Confirm Visit')
    fireEvent.click(confirmButton)

    await waitFor(() => {
      expect(createViewing).toHaveBeenCalledWith(expect.objectContaining({
        propertyId: 'prop-1',
        userId: 'user-1',
        scheduledTime: '10:00 AM',
        message: 'I want to see the pool'
      }))
      expect(mockPush).toHaveBeenCalledWith('/dashboard')
    })
  })
})
