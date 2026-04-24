import { useState } from 'react';
import Navbar from './components/landing/Navbar';
import Hero from './components/landing/Hero';
import About from './components/landing/About';
import Proposals from './components/landing/Proposals';
import NewsSection from './components/landing/NewsSection';
import VolunteerForm from './components/landing/VolunteerForm';
import Contact from './components/landing/Contact';
import AdminPortal from './components/AdminPortal';

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white selection:bg-campaign-red selection:text-white">
      <Navbar onAdminClick={() => setIsAdminOpen(true)} />
      <main>
        <Hero />
        <About />
        <Proposals />
        <NewsSection />
        <VolunteerForm />
      </main>
      <Contact />
      <AdminPortal isOpen={isAdminOpen} setIsOpen={setIsAdminOpen} />
    </div>
  );
}
