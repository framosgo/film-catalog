import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { useNavigate } from 'react-router'
import { useGetFilmsByCategory } from '../hooks'
import { FilmCarousel } from '..'
import { ROUTES } from '../../../constants'
import type { CategoryMovie } from '../../../types'

vi.mock('../hooks', () => ({
  useGetFilmsByCategory: vi.fn(),
}))

vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>(
    'react-router'
  )
  return {
    ...actual,
    useNavigate: vi.fn(),
  }
})

describe('FilmCarousel', () => {
  const DEFAULT_CATEGORY: CategoryMovie = 'popular'
  const mockNavigate = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(useNavigate).mockReturnValue(mockNavigate)
  })

  it('renders fetched films and matches snapshot', () => {
    const films = [
      { id: 1, title: 'Inception', imageUrl: '/inception.jpg' },
      { id: 2, title: 'Interstellar', imageUrl: '/interstellar.jpg' },
    ]

    vi.mocked(useGetFilmsByCategory).mockReturnValue({ films })

    const { asFragment } = render(
      <MemoryRouter>
        <FilmCarousel title="Popular Films" category={DEFAULT_CATEGORY} />
      </MemoryRouter>
    )

    expect(screen.getByText('Popular Films')).toBeInTheDocument()
    expect(screen.getByAltText('Inception')).toBeInTheDocument()
    expect(screen.getByAltText('Interstellar')).toBeInTheDocument()

    expect(asFragment()).toMatchSnapshot()
  })

  it('navigates to film details when a film is clicked', () => {
    const films = [
      { id: 42, title: 'Oppenheimer', imageUrl: '/oppenheimer.jpg' },
    ]

    vi.mocked(useGetFilmsByCategory).mockReturnValue({ films })

    render(
      <MemoryRouter>
        <FilmCarousel title="Upcoming Films" category={DEFAULT_CATEGORY} />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByAltText('Oppenheimer'))

    expect(mockNavigate).toHaveBeenCalledWith({
      pathname: ROUTES.filmByCategoryAndId
        .replace(':category', DEFAULT_CATEGORY)
        .replace(':id', '42'),
    })
  })

  it('renders nothing if films array is empty', () => {
    vi.mocked(useGetFilmsByCategory).mockReturnValue({ films: [] })

    render(
      <MemoryRouter>
        <FilmCarousel title="Empty Category" category={DEFAULT_CATEGORY} />
      </MemoryRouter>
    )

    expect(screen.getByText('Empty Category')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })
})
