import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { BackHomeLink } from '..'

describe('BackHomeLink', () => {
  const renderComponent = () =>
    render(<BackHomeLink />, { wrapper: MemoryRouter })

  it('matches snapshot', () => {
    const { asFragment } = renderComponent()
    expect(asFragment()).toMatchSnapshot()
  })

  it('should render the link to home', () => {
    const { getByText } = renderComponent()
    const linkElement = getByText(/Back to Home/i)
    expect(linkElement).toBeInTheDocument()
    expect(linkElement).toHaveAttribute('href', '/')
  })
})
