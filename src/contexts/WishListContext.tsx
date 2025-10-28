import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react'

type WishlistContextType = {
  wishlistIds: Set<string>
  addToWishlist: (id: string) => void
  removeFromWishlist: (id: string) => void
  isInWishlist: (id: string) => boolean
}

const WishlistContext = createContext<WishlistContextType | null>(null)

export const WishlistProvider = ({ children }: PropsWithChildren) => {
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const localWishlist = localStorage.getItem('wishlist')
      if (localWishlist) {
        setWishlistIds(new Set(JSON.parse(localWishlist)))
      }
    }
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('wishlist', JSON.stringify([...wishlistIds]))
    }
  }, [wishlistIds])

  const addToWishlist = (id: string) => {
    setWishlistIds((prev) => new Set(prev).add(id))
  }

  const removeFromWishlist = (id: string) => {
    setWishlistIds((prev) => {
      const newSet = new Set(prev)
      newSet.delete(id)
      return newSet
    })
  }

  const isInWishlist = (id: string) => wishlistIds.has(id)

  return (
    <WishlistContext.Provider
      value={{ wishlistIds, addToWishlist, removeFromWishlist, isInWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useWishlist = (): WishlistContextType => {
  const context = useContext(WishlistContext)
  if (!context)
    throw new Error('useWishlist must be used within WishlistProvider')
  return context
}
