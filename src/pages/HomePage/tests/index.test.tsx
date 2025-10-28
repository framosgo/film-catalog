import { render, screen } from '@testing-library/react'
import { HomePage } from '..'

vi.mock('../../../features/FilmCarousel', () => ({
  FilmCarousel: () => <div data-testid="film-carousel" />,
}))

vi.mock('../../../features/FilmWishlist', () => ({
  FilmWishlist: () => <div data-testid="film-wishlist" />,
}))

describe('HomePage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('matches snapshot', () => {
    const { asFragment } = render(<HomePage />)
    expect(asFragment()).toMatchSnapshot()
  })

  it('renders heading, paragraph, and its features', () => {
    render(<HomePage />)

    expect(screen.getByText('Film Catalog')).toBeInTheDocument()

    expect(
      screen.getByText('Explore a wide range of films and their details.')
    ).toBeInTheDocument()

    expect(screen.getAllByTestId('film-carousel')).toHaveLength(3)
    expect(screen.getByTestId('film-wishlist')).toBeInTheDocument()
  })
})
