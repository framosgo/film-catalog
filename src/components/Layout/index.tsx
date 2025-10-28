import { Outlet } from 'react-router'
import './styles.scss'

export const Layout = () => (
  <>
    <header>
      <h1>Film Catalog</h1>
    </header>
    <main>
      <Outlet />
    </main>
    <footer>
      <p>&copy; 2025 Film Catalog</p>
    </footer>
  </>
)
