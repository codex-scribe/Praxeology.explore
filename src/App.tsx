import { Route, Routes } from 'react-router'
import NotFound from './NotFound.tsx'
import ChapterPage from './outline/ChapterPage.tsx'
import OutlineHome from './outline/OutlineHome.tsx'
import OutlineLayout from './outline/OutlineLayout.tsx'
import SectionPage from './outline/SectionPage.tsx'
import Prologue from './prologue/Prologue.tsx'
import { scenes } from './prologue/scenes.ts'
import { END_PATH } from './prologue/screens.ts'

export default function App() {
  return (
    <Routes>
      {/* The main experience. One parent route, so moving between screens keeps the prologue
          mounted and lets it fade from one to the next; it reads the screen from the URL. */}
      <Route element={<Prologue />}>
        <Route index />
        {scenes.map((scene) => (
          <Route key={scene.id} path={scene.id} />
        ))}
        <Route path={END_PATH} />
      </Route>

      {/* The working outline: section-by-section drafts and figures. */}
      <Route path="outline" element={<OutlineLayout />}>
        <Route index element={<OutlineHome />} />
        <Route path="chapter/:slug" element={<ChapterPage />} />
        <Route path="chapter/:slug/:section" element={<SectionPage />} />
      </Route>

      <Route element={<OutlineLayout />}>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
