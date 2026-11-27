
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { ExperienceDetailsPage } from './pages/ExperienceDetailsPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { BookingPage } from './pages/BookingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { NotFoundPage } from './pages/NotFoundPage';

import { SmoothScroll } from './components/layout/SmoothScroll';
import ImageUploader from './components/ImageUploader';
import { ThemeProvider } from './contexts/ThemeContext';
import { SeoManager } from './components/seo/SeoManager';

export function App() {
    return (
        <ThemeProvider>
            <LanguageProvider>
                <BrowserRouter>
                    <SeoManager />
                    <SmoothScroll>
                        <div className="flex flex-col min-h-screen">
                            <a
                                href="#main-content"
                                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#005A9C] focus:text-white focus:font-bold focus:shadow-lg"
                            >
                                Skip to main content
                            </a>
                            <Navbar />

                            <main id="main-content" className="flex-1">
                                <Routes>
                                    {/* Primary Routes */}
                                    <Route path="/" element={<HomePage />} />
                                    <Route path="/experiences" element={<ExperiencesPage />} />
                                    <Route path="/experiences/:id" element={<ExperienceDetailsPage />} />
                                    <Route path="/destinations" element={<DestinationsPage />} />
                                    <Route path="/booking" element={<BookingPage />} />
                                    <Route path="/booking/:experienceId" element={<BookingPage />} />
                                    <Route path="/about" element={<AboutPage />} />
                                    <Route path="/our-team" element={<AboutPage />} />
                                    <Route path="/contact" element={<ContactPage />} />
                                    <Route path="/faqs" element={<FAQPage />} />
                                    <Route path="/image/upload_image" element={<ImageUploader />} />
                                    <Route path="/faq" element={<FAQPage />} />

                                    {/* Legacy Routes */}
                                    <Route path="/boat-listing" element={<ExperiencesPage />} />
                                    <Route path="/boat-market" element={<ExperiencesPage />} />
                                    <Route path="/boat-details/:id" element={<ExperienceDetailsPage />} />

                                    {/* 404 */}
                                    <Route path="*" element={<NotFoundPage />} />
                                </Routes>
                            </main>

                            <Footer />
                        </div>
                    </SmoothScroll>
                </BrowserRouter>
            </LanguageProvider>
        </ThemeProvider>
    );
}

export default App;
