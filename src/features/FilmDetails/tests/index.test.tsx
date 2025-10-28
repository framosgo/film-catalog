import { render, screen } from '@testing-library/react'
import { useParams } from 'react-router'
import { FilmDetails } from '..'
import { useGetFilmDetailsById } from '../hooks'
import { useAppContext } from '../../../contexts/AppContext'

vi.mock('react-router', () => ({
  useParams: vi.fn(),
}))

vi.mock('../hooks', () => ({
  useGetFilmDetailsById: vi.fn(),
}))

vi.mock('../../../contexts/AppContext', () => ({
  useAppContext: vi.fn(),
}))

describe('FilmDetails', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders preloaded (SSR) film details correctly', () => {
    vi.mocked(useParams).mockReturnValue({ id: '550' })
    vi.mocked(useAppContext).mockReturnValue({
      filmDetails: {
        id: 550,
        title: 'Fight Club',
        overview: 'An insomniac meets a soap salesman.',
        imageUrl: 'https://image.tmdb.org/t/p/w500/fightclub.jpg',
      },
    })
    vi.mocked(useGetFilmDetailsById).mockReturnValue({
      filmDetails: null,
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

  it('renders fetched film details when SSR data does not match params', () => {
    vi.mocked(useParams).mockReturnValue({ id: '123' })
    vi.mocked(useAppContext).mockReturnValue({
      filmDetails: {
        id: 550,
        title: 'Old Film',
        overview: 'old',
        imageUrl: '',
      },
    })
    vi.mocked(useGetFilmDetailsById).mockReturnValue({
      filmDetails: {
        id: 123,
        title: 'New Movie',
        overview: 'A great movie.',
        imageUrl: 'https://image.tmdb.org/t/p/w500/new.jpg',
      },
    })

    render(<FilmDetails />)

    expect(screen.getByText('New Movie')).toBeInTheDocument()
    expect(screen.getByText('A great movie.')).toBeInTheDocument()
  })

  it('renders nothing if no film data is available', () => {
    vi.mocked(useParams).mockReturnValue({ id: '999' })
    vi.mocked(useAppContext).mockReturnValue({ filmDetails: undefined })
    vi.mocked(useGetFilmDetailsById).mockReturnValue({ filmDetails: null })

    render(<FilmDetails />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.queryByText(/Add to wishlist/i)).not.toBeInTheDocument()
  })
})
