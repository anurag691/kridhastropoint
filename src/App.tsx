import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { LanguageProvider } from '@/context/LanguageContext'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'
import { AboutPage } from '@/pages/AboutPage'
import { VedicIndexPage } from '@/pages/VedicIndexPage'
import { VedicDetailPage } from '@/pages/VedicDetailPage'
import { SpiritualIndexPage } from '@/pages/SpiritualIndexPage'
import { ChakrasPage } from '@/pages/ChakrasPage'
import { ReikiPage } from '@/pages/ReikiPage'
import { MantraSadhanaPage } from '@/pages/MantraSadhanaPage'
import { GayatriSadhanaPage } from '@/pages/GayatriSadhanaPage'
import { HanumanSadhanaPage } from '@/pages/HanumanSadhanaPage'
import { SadhanaPaathPage } from '@/pages/SadhanaPaathPage'
import { CoursesPage } from '@/pages/CoursesPage'
import { CourseDetailPage } from '@/pages/CourseDetailPage'
import { ContactPage } from '@/pages/ContactPage'
import { LegalPage } from '@/pages/LegalPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export default function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="vedic-sciences" element={<VedicIndexPage />} />
              <Route path="vedic-sciences/:slug" element={<VedicDetailPage />} />
              <Route path="spiritual-practices" element={<SpiritualIndexPage />} />
              <Route path="spiritual-practices/chakras" element={<ChakrasPage />} />
              <Route path="spiritual-practices/reiki" element={<ReikiPage />} />
              <Route path="spiritual-practices/mantra-sadhana" element={<MantraSadhanaPage />} />
              <Route path="spiritual-practices/gayatri-sadhana" element={<GayatriSadhanaPage />} />
              <Route path="spiritual-practices/hanuman-sadhana" element={<HanumanSadhanaPage />} />
              <Route path="spiritual-practices/sadhana-paath" element={<SadhanaPaathPage />} />
              <Route path="courses" element={<CoursesPage />} />
              <Route path="courses/:slug" element={<CourseDetailPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="privacy" element={<LegalPage kind="privacy" />} />
              <Route path="terms" element={<LegalPage kind="terms" />} />
              <Route path="disclaimer" element={<LegalPage kind="disclaimer" />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </HelmetProvider>
  )
}
