import { Routes, Route } from 'react-router'
import { Layout } from '../components/Layout'
import { HomePage, Game1Page } from '../pages'
import { ROUTES } from '../constants'

export const Router = () => (
  <Routes>
    <Route path={ROUTES.home} element={<Layout />}>
      <Route index element={<HomePage />} />
      <Route path={ROUTES.filmByCategoryAndId} element={<Game1Page />} />
    </Route>
  </Routes>
)
