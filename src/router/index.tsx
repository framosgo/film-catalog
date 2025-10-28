import { Routes, Route } from 'react-router'
import { Layout } from '../components/Layout'
import { HomePage, FilmDetailsPage } from '../pages'
import { ROUTES } from '../constants'

export const Router = () => (
  <Routes>
    <Route path={ROUTES.home} element={<Layout />}>
      <Route index element={<HomePage />} />
      <Route path={ROUTES.filmByCategoryAndId} element={<FilmDetailsPage />} />
    </Route>
  </Routes>
)
