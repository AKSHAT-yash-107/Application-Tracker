import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import ApplicationList from './pages/ApplicationList'
import ApplicationDetail from './pages/ApplicationDetail'
import NewApplication from './pages/NewApplication'
import EditApplication from './pages/EditApplication'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-ink-50">
        <Navbar />
        <main className="pb-16">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/applications" element={<ApplicationList />} />
            <Route path="/applications/new" element={<NewApplication />} />
            <Route path="/applications/:id" element={<ApplicationDetail />} />
            <Route path="/applications/:id/edit" element={<EditApplication />} />
          </Routes>
        </main>
        <footer className="fixed bottom-0 inset-x-0 border-t border-ink-100 bg-white/80 backdrop-blur-sm py-2 text-center text-xs text-ink-300">
          AppTrack — Job Application Tracker
        </footer>
      </div>
    </BrowserRouter>
  )
}
