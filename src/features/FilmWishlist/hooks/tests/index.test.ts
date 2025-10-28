import { renderHook } from '@testing-library/react'
import { useWishListItems } from '..'
import { useAppContext } from '../../../../contexts/AppContext'
import { useWishlist } from '../../../../contexts/WishListContext'
import type { CarouselItem } from '../../../../types'

vi.mock('../../../../contexts/AppContext', () => ({
  useAppContext: vi.fn(),
}))

vi.mock('../../../../contexts/WishListContext', () => ({
  useWishlist: vi.fn(),
}))

describe('useWishListItems', () => {
  const mockFilms = [
    { id: 1, title: 'Inception', imageUrl: '/inception.jpg' },
    { id: 2, title: 'Interstellar', imageUrl: '/interstellar.jpg' },
    { id: 3, title: 'Dunkirk', imageUrl: '/dunkirk.jpg' },
  ]

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns wishlist items correctly', () => {
    vi.mocked(useWishlist).mockReturnValue({
      wishlistIds: new Set(['1', '3']),
      addToWishlist: vi.fn(),
      removeFromWishlist: vi.fn(),
      isInWishlist: vi.fn(),
    })

    vi.mocked(useAppContext).mockReturnValue({
      setCategoryFilms: vi.fn(),
      setFilmDetails: vi.fn(),
      popular: [mockFilms[0]],
      top_rated: [mockFilms[1]],
      upcoming: [mockFilms[2]],
    })

    const { result } = renderHook(() => useWishListItems())

    const expected: CarouselItem[] = [
      { id: 1, title: 'Inception', imageUrl: '/inception.jpg' },
      { id: 3, title: 'Dunkirk', imageUrl: '/dunkirk.jpg' },
    ]

    expect(result.current.items).toEqual(expected)
  })

  it('ignores wishlist ids that are not in films', () => {
    vi.mocked(useWishlist).mockReturnValue({
      wishlistIds: new Set(['1', '999']),
      addToWishlist: vi.fn(),
      removeFromWishlist: vi.fn(),
      isInWishlist: vi.fn(),
    })

    vi.mocked(useAppContext).mockReturnValue({
      setCategoryFilms: vi.fn(),
      setFilmDetails: vi.fn(),
      popular: [mockFilms[0]],
      top_rated: [mockFilms[1]],
      upcoming: [mockFilms[2]],
    })

    const { result } = renderHook(() => useWishListItems())

    const expected: CarouselItem[] = [
      { id: 1, title: 'Inception', imageUrl: '/inception.jpg' },
    ]

    expect(result.current.items).toEqual(expected)
  })

  it('returns empty array when wishlist is empty', () => {
    vi.mocked(useWishlist).mockReturnValue({
      wishlistIds: new Set([]),
      addToWishlist: vi.fn(),
      removeFromWishlist: vi.fn(),
      isInWishlist: vi.fn(),
    })

    vi.mocked(useAppContext).mockReturnValue({
      setCategoryFilms: vi.fn(),
      setFilmDetails: vi.fn(),
      popular: [mockFilms[0]],
      top_rated: [mockFilms[1]],
      upcoming: [mockFilms[2]],
    })

    const { result } = renderHook(() => useWishListItems())

    expect(result.current.items).toEqual([])
  })
})
