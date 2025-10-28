import { render, screen } from '@testing-library/react'
import { FilmWishlist } from '..'
import { useWishListItems } from '../hooks'

vi.mock('../hooks', () => ({
  useWishListItems: vi.fn(),
}))

describe('FilmWishlist', () => {
  const mockItems = [
    { id: 1, title: 'Inception', imageUrl: '/inception.jpg' },
    { id: 2, title: 'Interstellar', imageUrl: '/interstellar.jpg' },
  ]

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('matches snapshot when wishlist has items', () => {
    vi.mocked(useWishListItems).mockReturnValue({ items: mockItems })

    const { asFragment } = render(<FilmWishlist />)
    expect(asFragment()).toMatchSnapshot()
  })

  it('renders nothing when there are no wishlist items', () => {
    vi.mocked(useWishListItems).mockReturnValue({ items: [] })

    const { container } = render(<FilmWishlist />)
    expect(container.firstChild).toBeNull()
  })

  it('renders Carousel when wishlist has items', () => {
    vi.mocked(useWishListItems).mockReturnValue({ items: mockItems })

    render(<FilmWishlist />)

    expect(screen.getByText('Wishlist')).toBeInTheDocument()
    expect(screen.getByAltText('Inception')).toBeInTheDocument()
    expect(screen.getByAltText('Interstellar')).toBeInTheDocument()
  })
})
