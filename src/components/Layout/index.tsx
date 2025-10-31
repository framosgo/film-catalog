import { Outlet } from 'react-router'
import './styles.scss'

export const Layout = () => {
  return (
    <>
      <main>
        <Outlet />
      </main>
      <footer></footer>
    </>
  )
}
