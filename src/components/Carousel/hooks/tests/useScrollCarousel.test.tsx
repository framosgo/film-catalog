import { act, renderHook } from '@testing-library/react'
import { useScrollCarousel } from '../useScrollCarousel'

describe('useScrollCarousel', () => {
  let scrollRef: React.RefObject<HTMLDivElement>
  let scroll: (direction: 'left' | 'right') => void

  beforeEach(() => {
    scrollRef = {
      current: {
        scrollLeft: 0,
        clientWidth: 100,
        scrollWidth: 300,
        scrollTo: vi.fn(),
        scrollBy: vi.fn(),
      },
    } as unknown as React.RefObject<HTMLDivElement>

    const { result } = renderHook(() => useScrollCarousel())
    result.current.scrollRef.current = scrollRef.current
    scroll = result.current.scroll
  })

  test('scrolls right normally', () => {
    act(() => {
      scroll('right')
    })
    expect(scrollRef.current.scrollBy).toHaveBeenCalledWith({
      left: 100,
      behavior: 'smooth',
    })
  })

  test('scrolls left normally', () => {
    act(() => {
      scrollRef.current.scrollLeft = 200 // Simulate being near the end
      scroll('left')
    })
    expect(scrollRef.current.scrollBy).toHaveBeenCalledWith({
      left: -100,
      behavior: 'smooth',
    })
  })

  test('scrolls to the beginning when at the end', () => {
    act(() => {
      scrollRef.current.scrollLeft = 250 // Near the end
      scroll('right')
    })
    expect(scrollRef.current.scrollTo).toHaveBeenCalledWith({
      left: 0,
      behavior: 'smooth',
    })
  })

  test('scrolls to the end when at the beginning', () => {
    act(() => {
      scrollRef.current.scrollLeft = 0 // At the beginning
      scroll('left')
    })
    expect(scrollRef.current.scrollTo).toHaveBeenCalledWith({
      left: 300,
      behavior: 'smooth',
    })
  })
})
