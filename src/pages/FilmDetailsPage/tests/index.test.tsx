import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import '@testing-library/jest-dom'
import { FilmDetailsPage } from '..'

vi.mock('../../../components/BackHomeLink', () => ({
  BackHomeLink: () => <div data-testid="mock-back-home">Back to Home</div>,
}))

vi.mock('../../../features/FilmDetails', () => ({
  FilmDetails: () => (
    <div data-testid="mock-film-details">Film Details Component</div>
  ),
}))

describe('FilmDetailsPage', () => {
  const renderComponent = () =>
    render(
      <MemoryRouter>
        <FilmDetailsPage />
      </MemoryRouter>
    )

  it('matches snapshot', () => {
    const { container } = renderComponent()
    expect(container).toMatchSnapshot()
  })

  it('renders all components correctly', () => {
    renderComponent()

    expect(
      screen.getByText('Welcome to the Film Details Page')
    ).toBeInTheDocument()
    expect(screen.getByTestId('mock-back-home')).toBeInTheDocument()
    expect(screen.getByTestId('mock-film-details')).toBeInTheDocument()
  })
})
