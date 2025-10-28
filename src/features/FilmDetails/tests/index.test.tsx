import { render, screen, fireEvent } from '@testing-library/react'
import { useParams } from 'react-router'
import { FilmDetails } from '..'
import { useGetFilmDetailsById } from '../hooks'
import { useWishlist } from '../../../contexts/WishListContext'

vi.mock('react-router', () => ({
  useParams: vi.fn(),
}))

vi.mock('../hooks', () => ({
  useGetFilmDetailsById: vi.fn(),
}))

vi.mock('../../../contexts/WishListContext', () => ({
  useWishlist: vi.fn(),
}))

describe('FilmDetails', () => {
  const mockAdd = vi.fn()
  const mockRemove = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(useParams).mockReturnValue({ id: '550', category: 'popular' })
    vi.mocked(useWishlist).mockReturnValue({
      wishlistIds: new Set(),
      addToWishlist: mockAdd,
      removeFromWishlist: mockRemove,
      isInWishlist: vi.fn().mockReturnValue(false),
    })
  })

  it('renders film details correctly', () => {
    vi.mocked(useGetFilmDetailsById).mockReturnValue({
      filmDetails: {
        id: 550,
        title: 'Fight Club',
        overview: 'An insomniac meets a soap salesman.',
        imageUrl: 'https://image.tmdb.org/t/p/w500/fightclub.jpg',
      },
    })

    render(<FilmDetails />)

    expect(screen.getByText('Fight Club')).toBeInTheDocument()
    expect(
      screen.getByText('An insomniac meets a soap salesman.')
    ).toBeInTheDocument()
    const img = screen.getByRole('img') as HTMLImageElement
    expect(img.src).toBe('https://image.tmdb.org/t/p/w500/fightclub.jpg')
    expect(
      screen.getByRole('button', { name: /Add to wishlist/i })
    ).toBeInTheDocument()
  })

  it('renders "Remove from wishlist" when already wishlisted', () => {
    vi.mocked(useWishlist).mockReturnValue({
      wishlistIds: new Set(),
      addToWishlist: mockAdd,
      removeFromWishlist: mockRemove,
      isInWishlist: vi.fn().mockReturnValue(true),
    })
    vi.mocked(useGetFilmDetailsById).mockReturnValue({
      filmDetails: {
        id: 550,
        title: 'Fight Club',
        overview: 'An insomniac meets a soap salesman.',
        imageUrl: 'https://image.tmdb.org/t/p/w500/fightclub.jpg',
      },
    })

    render(<FilmDetails />)

    expect(
      screen.getByRole('button', { name: /Remove from wishlist/i })
    ).toBeInTheDocument()
  })

  it('calls addToWishlist when clicking "Add to wishlist"', () => {
    vi.mocked(useGetFilmDetailsById).mockReturnValue({
      filmDetails: {
        id: 550,
        title: 'Fight Club',
        overview: 'An insomniac meets a soap salesman.',
        imageUrl: 'https://image.tmdb.org/t/p/w500/fightclub.jpg',
      },
    })

    render(<FilmDetails />)

    fireEvent.click(screen.getByRole('button'))
    expect(mockAdd).toHaveBeenCalledWith('550')
  })

  it('calls removeFromWishlist when clicking "Remove from wishlist"', () => {
    vi.mocked(useWishlist).mockReturnValue({
      wishlistIds: new Set(),
      addToWishlist: mockAdd,
      removeFromWishlist: mockRemove,
      isInWishlist: vi.fn().mockReturnValue(true),
    })
    vi.mocked(useGetFilmDetailsById).mockReturnValue({
      filmDetails: {
        id: 550,
        title: 'Fight Club',
        overview: 'An insomniac meets a soap salesman.',
        imageUrl: 'https://image.tmdb.org/t/p/w500/fightclub.jpg',
      },
    })

    render(<FilmDetails />)

    fireEvent.click(screen.getByRole('button'))
    expect(mockRemove).toHaveBeenCalledWith('550')
  })

  it('renders nothing if filmDetails is not available', () => {
    vi.mocked(useGetFilmDetailsById).mockReturnValue({ filmDetails: undefined })

    const { container } = render(<FilmDetails />)
    expect(container.firstChild).toBeNull()
  })

  it('applies category-based class name', () => {
    vi.mocked(useGetFilmDetailsById).mockReturnValue({
      filmDetails: {
        id: 550,
        title: 'Fight Club',
        overview: 'An insomniac meets a soap salesman.',
        imageUrl: 'https://image.tmdb.org/t/p/w500/fightclub.jpg',
      },
    })

    const { container } = render(<FilmDetails />)
    const section = container.querySelector('section')

    expect(section).toHaveClass('film-details--popular')
  })
})
