import { render, screen } from '@testing-library/react'
import { HomePage } from '..'

vi.mock('../../../features/FilmCatalog', () => ({
  FilmCatalog: () => <div data-testid="film-catalog" />,
}))

describe('HomePage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('matches snapshot', () => {
    const { asFragment } = render(<HomePage />)
    expect(asFragment()).toMatchSnapshot()
  })

  it('renders heading, paragraph, and FilmCatalog', () => {
    render(<HomePage />)

    expect(
      screen.getByText('Welcome to the Film Catalog Page')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Explore a wide range of films and their details.')
    ).toBeInTheDocument()

    expect(screen.getByTestId('film-catalog')).toBeInTheDocument()
  })
})
