import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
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

export function App() {
    return (
        <LanguageProvider>
            <BrowserRouter>
                <SmoothScroll>
                    <div className="flex flex-col min-h-screen">
                        <Navbar />
                        <main className="flex-1">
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

                                {/* Legacy & Reference Routes Compatibility */}
                                <Route path="/boat-listing" element={<ExperiencesPage />} />
                                <Route path="/boat-market" element={<ExperiencesPage />} />
                                <Route path="/boat-details/:id" element={<ExperienceDetailsPage />} />

                                {/* 404 Catch-All */}
                                <Route path="*" element={<NotFoundPage />} />
                            </Routes>
                        </main>
                        <Footer />
                    </div>
                </SmoothScroll>
            </BrowserRouter>
        </LanguageProvider>
    );
}

export default App;
