import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router'
import { Layout } from '..'
import { ROUTES } from '../../../constants'

describe('Layout', () => {
  const renderComponent = () =>
    render(
      <MemoryRouter initialEntries={[ROUTES.home]}>
        <Routes>
          <Route path={ROUTES.home} element={<Layout />}>
            <Route index element={<div>Outlet Content</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    )

  it('matches snapshot', () => {
    const { asFragment } = renderComponent()

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders header, footer and outlet content', () => {
    renderComponent()

    expect(
      screen.getByRole('heading', { level: 1, name: /Film Catalog/i })
    ).toBeInTheDocument()
    expect(screen.getByText(/Outlet Content/i)).toBeInTheDocument()
    expect(screen.getByText(/©\s*2025\s*Film Catalog/i)).toBeInTheDocument()
  })
})
