import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { CartProvider } from './contexts/CartContext';
import Layout from './components/Layout';
// Fix: Import HomePage to use for the root route.
import HomePage from './pages/HomePage';
import StoriesCollectionPage from './pages/StoriesCollectionPage';
import StoryCreatorPage from './pages/StoryCreatorPage';
import PersonalizationStudioPage from './pages/PersonalizationStudioPage';
import PreviewPage from './pages/PreviewPage';
import CheckoutPage from './pages/CheckoutPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import SubmittedSuccessPage from './pages/SubmittedSuccessPage';
import NotFoundPage from './pages/NotFoundPage';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <CartProvider>
        <HashRouter>
          <Layout>
            <Routes>
              {/* Fix: Use HomePage for the root path to ensure a valid module is loaded. */}
              <Route path="/" element={<HomePage />} />
              <Route path="/stories" element={<StoriesCollectionPage />} />
              <Route path="/create" element={<StoryCreatorPage />} />
              <Route path="/personalize/:storyId" element={<PersonalizationStudioPage />} />
              <Route path="/preview/:storyId" element={<PreviewPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/success" element={<SubmittedSuccessPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </HashRouter>
      </CartProvider>
    </LanguageProvider>
  );
};

export default App;
