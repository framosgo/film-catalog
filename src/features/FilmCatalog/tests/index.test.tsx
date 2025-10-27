import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { MemoryRouter } from 'react-router'
import { FilmCatalog } from '..'
import {
  useAppContext,
  type AppContextType,
} from '../../../contexts/AppContext'

vi.mock('../../../contexts/AppContext', () => ({
  useAppContext: vi.fn(),
}))

describe('FilmCatalog (integrated FilmCarousel)', () => {
  const mockContextData: AppContextType = {
    popularFilms: [
      { id: 1, title: 'Inception', imageUrl: '/inception.jpg' },
      { id: 2, title: 'Interstellar', imageUrl: '/interstellar.jpg' },
    ],
    topRatedFilms: [{ id: 3, title: 'Dune', imageUrl: '/dune.jpg' }],
    upcomingFilms: [],
  }

  const renderComponent = () =>
    render(<FilmCatalog />, { wrapper: MemoryRouter })

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(useAppContext).mockReturnValue(mockContextData)
  })

  it('matches snapshot using the actual FilmCarousel component', () => {
    const { asFragment } = renderComponent()
    expect(asFragment()).toMatchSnapshot()
  })

  it('renders the catalog and shows preloaded film titles', () => {
    renderComponent()

    expect(screen.getByText('Film Catalog Component')).toBeInTheDocument()

    expect(screen.queryByAltText('Inception')).toBeInTheDocument()
    expect(screen.queryByAltText('Interstellar')).toBeInTheDocument()
    expect(screen.queryByAltText('Dune')).toBeInTheDocument()
  })
})
