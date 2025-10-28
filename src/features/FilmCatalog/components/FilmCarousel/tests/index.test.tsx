import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { FilmCarousel } from '..'
import { ROUTES } from '../../../../../constants'

vi.mock('../../../hooks', () => ({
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

import { useNavigate } from 'react-router'
import { useGetFilmsByCategory } from '../../../hooks'
import type { CategoryMovie } from '../../../../../types'

describe('FilmCarousel', () => {
  const DEFAULT_CATEGORY: CategoryMovie = 'popular'
  const mockNavigate = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(useNavigate).mockReturnValue(mockNavigate)
  })

  it('renders with preloaded films and matches snapshot', () => {
    const preloadedFilms = [
      { id: 1, title: 'Inception' },
      { id: 2, title: 'Interstellar' },
    ]

    vi.mocked(useGetFilmsByCategory).mockReturnValue({ films: [] })

    const { asFragment } = render(
      <MemoryRouter>
        <FilmCarousel
          title="Popular Films"
          category={DEFAULT_CATEGORY}
          preloadedFilms={preloadedFilms}
        />
      </MemoryRouter>
    )

    expect(screen.getByText('Popular Films')).toBeInTheDocument()
    expect(screen.getByAltText('Inception')).toBeInTheDocument()

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders fetched films when no preloaded films provided', () => {
    const fetchedFilms = [
      { id: 3, title: 'Tenet' },
      { id: 4, title: 'Dunkirk' },
    ]

    vi.mocked(useGetFilmsByCategory).mockReturnValue({ films: fetchedFilms })

    render(
      <MemoryRouter>
        <FilmCarousel title="Top Rated" category="top_rated" />
      </MemoryRouter>
    )

    expect(screen.getByText('Top Rated')).toBeInTheDocument()
    expect(screen.getByAltText('Tenet')).toBeInTheDocument()
  })

  it('navigates to film details when a film is clicked', () => {
    const preloadedFilms = [{ id: 42, title: 'Oppenheimer' }]
    vi.mocked(useGetFilmsByCategory).mockReturnValue({ films: [] })

    render(
      <MemoryRouter>
        <FilmCarousel
          title="Upcoming"
          category={DEFAULT_CATEGORY}
          preloadedFilms={preloadedFilms}
        />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByAltText('Oppenheimer'))

    expect(mockNavigate).toHaveBeenCalledWith({
      pathname: ROUTES.filmByCategoryAndId
        .replace(':category', DEFAULT_CATEGORY)
        .replace(':id', '42'),
    })
  })
})
