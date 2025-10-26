import { Outlet } from 'react-router'
import './index.scss'

export const Layout = () => {
  return (
    <>
      <header>
        <h1>Film Catalog</h1>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>&copy; 2024 Film Catalog</p>
      </footer>
    </>
  )
}
