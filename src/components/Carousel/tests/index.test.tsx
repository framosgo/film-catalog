import { fireEvent, render, screen } from '@testing-library/react'
import { useScrollCarousel } from '../hooks/useScrollCarousel'
import { Carousel } from '..'
import type { CarouselItem } from '../../../types'

vi.mock('../hooks/useScrollCarousel', () => {
  return {
    useScrollCarousel: vi.fn(() => ({
      scrollRef: { current: null },
      scroll: vi.fn(),
    })),
  }
})

describe('Carousel', () => {
  const mockedUseScrollCarousel = vi.mocked(useScrollCarousel)
  const DEFAULT_ITEMS = [
    { id: 1, title: 'Item 1', imageUrl: 'url1' },
    { id: 2, title: 'Item 2', imageUrl: 'url2' },
  ]
  const renderComponent = (
    items: CarouselItem[],
    title = 'Test',
    onClickItem = vi.fn()
  ) =>
    render(<Carousel title={title} onClickItem={onClickItem} items={items} />)

  beforeEach(() => {
    mockedUseScrollCarousel.mockReset()
    mockedUseScrollCarousel.mockReturnValue({
      scrollRef: { current: null },
      scroll: vi.fn(),
    })
  })

  it('matches snapshot', () => {
    const { asFragment } = renderComponent(DEFAULT_ITEMS, 'Snapshot Carousel')
    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with given props', () => {
    const title = 'Test Carousel'
    renderComponent(DEFAULT_ITEMS, title)

    expect(screen.getByText(title)).toBeInTheDocument()
    expect(screen.getAllByRole('img')[0]).toHaveAttribute(
      'src',
      DEFAULT_ITEMS[0].imageUrl
    )
  })

  it('renders the correct number of items', () => {
    renderComponent(DEFAULT_ITEMS)

    expect(screen.getAllByRole('img')).toHaveLength(DEFAULT_ITEMS.length)
  })

  it('renders only title if there is no items', () => {
    const title = 'TeEmptyst Carousel'
    renderComponent([], title)

    expect(screen.getByText(title)).toBeInTheDocument()
    expect(screen.queryAllByRole('img')).toHaveLength(0)
  })

  it('calls onClickItem with the correct id when an item is clicked', () => {
    const onClickItem = vi.fn()

    renderComponent(DEFAULT_ITEMS, 'Test', onClickItem)

    fireEvent.click(screen.getAllByRole('img')[0])

    expect(onClickItem).toHaveBeenCalledWith(1)
  })

  it('calls scroll function when left button is clicked', () => {
    const scrollMock = vi.fn()
    mockedUseScrollCarousel.mockReturnValue({
      scrollRef: { current: null },
      scroll: scrollMock,
    })

    renderComponent(DEFAULT_ITEMS)

    fireEvent.click(screen.getByTestId('carousel__arrow--left'))

    expect(scrollMock).toHaveBeenCalledWith('left')
  })

  it('calls scroll function when right button is clicked', () => {
    const scrollMock = vi.fn()
    mockedUseScrollCarousel.mockReturnValue({
      scrollRef: { current: null },
      scroll: scrollMock,
    })

    renderComponent(DEFAULT_ITEMS)
    fireEvent.click(screen.getByTestId('carousel__arrow--right'))

    expect(scrollMock).toHaveBeenCalledWith('right')
  })
})
