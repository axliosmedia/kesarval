/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Facebook, Instagram, Mail, Phone, MapPin, ExternalLink, Hotel, Trees, PartyPopper, Utensils, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const sections = [
  {
    id: 'the-fern',
    title: 'Kesarval The Fern',
    description: 'Experience luxury and comfort at our premium hotel section. A perfect blend of modern amenities and traditional Goan hospitality.',
    image: 'https://lh3.googleusercontent.com/d/1GEACQcTI9-l19zdGv2LWZoI13YnqG044',
    icon: <Hotel className="w-8 h-8" />,
    facebook: 'https://www.facebook.com/tfkesarval/',
    instagram: 'https://www.instagram.com/kesarvalthefern/',
  },
  {
    id: 'gardens',
    title: 'Kesarval Gardens',
    description: 'Lush green landscapes and serene environments for your relaxation and outdoor events.',
    image: 'https://lh3.googleusercontent.com/d/1HTeJ0Ni5Gq5H3nTH3wd04ynK7gi5iHQK',
    icon: <Trees className="w-8 h-8" />,
    // Facebook link removed as per user request
    instagram: 'https://www.instagram.com/kesarvalgardens/',
  },
  {
    id: 'banquets',
    title: 'Kesarval Banquets',
    description: 'Grand halls and elegant spaces for weddings, conferences, and celebrations.',
    image: 'https://lh3.googleusercontent.com/d/1x0NWjTr_mzxP8VWR2Miy9qzXHv0uG04w',
    icon: <PartyPopper className="w-8 h-8" />,
    facebook: 'https://www.facebook.com/kesarvalbanquets/',
    instagram: 'https://www.instagram.com/kesarvalbanquets/',
  },
  {
    id: 'restaurants',
    title: 'Dining & Restaurants',
    description: 'Savor the finest flavors of Goa and international cuisines at our signature restaurants.',
    image: 'https://lh3.googleusercontent.com/d/1i4d26YFWdUK6Xslkqe3KRMHfQfj8Frau',
    icon: <Utensils className="w-8 h-8" />,
    facebook: 'https://www.facebook.com/tfkesarval/',
    instagram: 'https://www.instagram.com/kesarvalthefern/',
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#d4af37] font-sans selection:bg-[#d4af37] selection:text-black">
      {/* Hero Section */}
      <header className="relative h-[70vh] flex items-center justify-center overflow-hidden border-b border-[#d4af37]/20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/luxury/1920/1080" 
            alt="Luxury background" 
            className="w-full h-full object-cover opacity-30 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0a]" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4"
        >
          <h1 className="text-5xl md:text-7xl font-serif mb-4 tracking-tighter uppercase">
            Kesarval
          </h1>
          <p className="text-lg md:text-xl text-[#d4af37]/80 max-w-2xl mx-auto font-light tracking-widest uppercase">
            Hotels & Resorts • Goa
          </p>
          <div className="mt-8 h-px w-24 bg-[#d4af37] mx-auto opacity-50" />
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-[#121212] border border-[#d4af37]/10 p-6 rounded-2xl hover:border-[#d4af37]/40 transition-all duration-500 flex flex-col"
            >
              <div className="relative h-48 mb-6 overflow-hidden rounded-xl">
                <img 
                  src={section.image} 
                  alt={section.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-4 left-4 p-2 bg-black/60 backdrop-blur-md rounded-lg border border-[#d4af37]/20 text-[#d4af37]">
                  {section.icon}
                </div>
              </div>
              
              <h2 className="text-xl font-serif mb-3 tracking-tight uppercase">
                {section.title}
              </h2>
              
              <p className="text-[#d4af37]/60 mb-6 leading-relaxed font-light text-sm">
                {section.description}
              </p>

              <div className="flex items-center gap-3 mt-auto">
                {section.facebook && (
                  <a 
                    href={section.facebook} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 rounded-full border border-[#d4af37]/10 hover:bg-[#d4af37] hover:text-black transition-all duration-300"
                    aria-label={`Facebook for ${section.title}`}
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
                {section.instagram && (
                  <a 
                    href={section.instagram} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 rounded-full border border-[#d4af37]/10 hover:bg-[#d4af37] hover:text-black transition-all duration-300"
                    aria-label={`Instagram for ${section.title}`}
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                <button className="ml-auto text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 hover:gap-3 transition-all opacity-50 hover:opacity-100">
                  Explore <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-[#d4af37]/20 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-sans mb-6 uppercase tracking-[0.2em]">Kesarval</h3>
            <p className="text-[#d4af37]/50 max-w-md leading-relaxed font-light">
              A legacy of luxury in the heart of Goa. We offer unparalleled experiences across our hotels, gardens, and banquet halls.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] mb-6 opacity-80">Contact</h4>
            <ul className="space-y-4 text-sm font-light text-[#d4af37]/60">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4" /> +91 123 456 7890
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4" /> info@kesarval.com
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4" /> Verna, Goa, India
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] mb-6 opacity-80">Quick Links</h4>
            <ul className="space-y-4 text-sm font-light text-[#d4af37]/60">
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Reservations</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Gallery</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">About Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#d4af37]/10 text-center text-[10px] uppercase tracking-[0.3em] opacity-30">
          © {new Date().getFullYear()} Kesarval Hotels & Resorts • All Rights Reserved
        </div>
      </footer>
    </div>
  );
}
