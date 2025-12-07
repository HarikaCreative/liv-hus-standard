'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Users, Home as HomeIcon, Bath, Wifi, Car, X, ChevronLeft, ChevronRight, Utensils, Wind, Shield } from 'lucide-react'

const galleryImages = [
  {
    src: '/images/white-mountain-views.webp',
    alt: 'Pool with White Mountains view'
  },
  {
    src: '/images/hero-liv.webp',
    alt: 'Villa exterior with pool and garden'
  },
  {
    src: '/images/main-bedroom.webp',
    alt: 'Main bedroom with natural light'
  },
  {
    src: '/images/twin-bedroom.webp',
    alt: 'Twin bedroom'
  },
  {
    src: '/images/always-shade.webp',
    alt: 'Shaded outdoor dining terrace'
  },
  {
    src: '/images/Basseng_med_sjø.webp',
    alt: 'Pool with sea view through olive groves'
  },
  {
    src: '/images/new-kitchen.webp',
    alt: 'Modern kitchen'
  },
  {
    src: '/images/basic-bathroom.webp',
    alt: 'Bathroom'
  },
  {
    src: '/images/open-plan.webp',
    alt: 'Open plan living and dining'
  },
  {
    src: '/images/mediterranean-garden.webp',
    alt: 'Mediterranean garden with natural stone'
  },
]

export default function Home() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)

  const openLightbox = (index: number) => {
    setCurrentImage(index)
    setLightboxOpen(true)
  }

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % galleryImages.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-sand-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex items-center justify-between">
          <h1 className="font-serif text-2xl tracking-tight">Liv's Hus</h1>
          <div className="flex items-center gap-8">
            <a href="#gallery" className="text-sm hover:text-ocean-500 transition-colors hidden md:block">
              Gallery
            </a>
            <a href="#location" className="text-sm hover:text-ocean-500 transition-colors hidden md:block">
              Location
            </a>
            <a 
              href="#contact" 
              className="px-6 py-2.5 bg-ocean-500 text-white text-sm font-medium tracking-wide hover:bg-ocean-600 transition-colors"
            >
              Inquire
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60 z-10" />
        <img
          src="/images/white-mountain-views.webp"
          alt="Liv's Hus - Pool with White Mountains view"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <p className="text-sand-100 text-sm tracking-[0.3em] uppercase mb-6 font-light">
              Apokoronas, Crete
            </p>
            <h2 className="font-serif text-5xl md:text-7xl text-white mb-6 leading-tight">
              Where olive groves<br />meet the Aegean
            </h2>
            <p className="text-sand-100 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed mb-12">
              A serene retreat in the heart of Crete's countryside, where authentic island living awaits
            </p>
            <button 
              onClick={() => openLightbox(0)}
              className="px-8 py-3 bg-white/10 backdrop-blur-sm text-white border border-white/30 hover:bg-white/20 transition-all"
            >
              Explore Gallery
            </button>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <p className="text-ocean-500 text-sm tracking-[0.2em] uppercase mb-6 font-medium">
            The Experience
          </p>
          <h3 className="font-serif text-4xl md:text-5xl mb-8 leading-tight text-balance">
            Your private sanctuary in Apokoronas
          </h3>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              Discover the essence of Cretan hospitality in Liv's Hus, a thoughtfully designed 2-bedroom villa 
              that captures the soul of the Mediterranean. Surrounded by ancient olive groves and within reach 
              of pristine beaches, this retreat offers the perfect balance of tranquility and adventure.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Wake to the gentle rustling of olive trees, spend your days exploring charming villages and 
              secluded coves, and return to your private haven where every detail has been considered for 
              your comfort.
            </p>
          </div>
        </div>
      </section>

      {/* Property Features */}
      <section className="py-24 px-6 lg:px-12 bg-sand-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <img
                src="/images/open-plan.webp"
                alt="Open plan living space"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div>
              <p className="text-ocean-500 text-sm tracking-[0.2em] uppercase mb-4 font-medium">
                The Villa
              </p>
              <h4 className="font-serif text-3xl md:text-4xl mb-6">
                Designed for authentic living
              </h4>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our villa seamlessly blends traditional Cretan architecture with contemporary comfort. 
                Whitewashed walls, terracotta tiles, and expansive windows frame views of olive groves 
                and distant mountains.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-ocean-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium mb-1">Sleeps 4</p>
                    <p className="text-sm text-gray-500">2 Bedrooms</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Bath className="w-5 h-5 text-ocean-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium mb-1">2 Bathrooms</p>
                    <p className="text-sm text-gray-500">Modern amenities</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <HomeIcon className="w-5 h-5 text-ocean-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium mb-1">120 m²</p>
                    <p className="text-sm text-gray-500">Living space</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-ocean-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium mb-1">Parking</p>
                    <p className="text-sm text-gray-500">Private drive</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div className="border-t border-sand-200 pt-16">
            <h5 className="font-serif text-2xl mb-8">Amenities & Services</h5>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <Wifi className="w-6 h-6 text-ocean-500 mb-3" />
                <h6 className="font-medium mb-2">High-speed WiFi</h6>
                <p className="text-sm text-gray-600">Stay connected throughout the villa</p>
              </div>
              <div>
                <Utensils className="w-6 h-6 text-ocean-500 mb-3" />
                <h6 className="font-medium mb-2">Fully equipped kitchen</h6>
                <p className="text-sm text-gray-600">Everything for home-cooked meals</p>
              </div>
              <div>
                <Wind className="w-6 h-6 text-ocean-500 mb-3" />
                <h6 className="font-medium mb-2">Air conditioning</h6>
                <p className="text-sm text-gray-600">Climate control in all rooms</p>
              </div>
              <div>
                <Shield className="w-6 h-6 text-ocean-500 mb-3" />
                <h6 className="font-medium mb-2">Secure parking</h6>
                <p className="text-sm text-gray-600">Private, gated driveway</p>
              </div>
              <div>
                <svg className="w-6 h-6 text-ocean-500 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <h6 className="font-medium mb-2">Outdoor terrace</h6>
                <p className="text-sm text-gray-600">Perfect for al fresco dining</p>
              </div>
              <div>
                <svg className="w-6 h-6 text-ocean-500 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                <h6 className="font-medium mb-2">Concierge service</h6>
                <p className="text-sm text-gray-600">Assistance with reservations and activities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Gallery with Lightbox */}
      <section id="gallery" className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-ocean-500 text-sm tracking-[0.2em] uppercase mb-4 font-medium">
              Gallery
            </p>
            <h4 className="font-serif text-3xl md:text-4xl">A glimpse into your retreat</h4>
          </div>
          
          <div className="grid md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index)}
                className="relative overflow-hidden group cursor-pointer aspect-square"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 text-white hover:text-sand-200 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          
          <button
            onClick={prevImage}
            className="absolute left-6 text-white hover:text-sand-200 transition-colors"
          >
            <ChevronLeft className="w-12 h-12" />
          </button>
          
          <div className="max-w-6xl max-h-[90vh] px-20">
            <img
              src={galleryImages[currentImage].src}
              alt={galleryImages[currentImage].alt}
              className="w-full h-full object-contain"
            />
            <p className="text-white text-center mt-4 text-sm">
              {currentImage + 1} / {galleryImages.length}
            </p>
          </div>
          
          <button
            onClick={nextImage}
            className="absolute right-6 text-white hover:text-sand-200 transition-colors"
          >
            <ChevronRight className="w-12 h-12" />
          </button>
        </div>
      )}

      {/* Location */}
      <section id="location" className="py-24 px-6 lg:px-12 bg-sand-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <p className="text-ocean-500 text-sm tracking-[0.2em] uppercase mb-4 font-medium">
                Location
              </p>
              <h4 className="font-serif text-3xl md:text-4xl mb-6">
                The heart of authentic Crete
              </h4>
              <p className="text-gray-600 leading-relaxed mb-6">
                Apokoronas is a region of rare beauty, where traditional villages cling to hillsides and 
                olive groves stretch to the horizon. Our villa sits at the crossroads of culture and nature.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-ocean-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">5 minutes to traditional tavernas</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-ocean-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">15 minutes to pristine beaches</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-ocean-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">30 minutes to Chania's Venetian harbor</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-ocean-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">45 minutes to Chania International Airport</span>
                </li>
              </ul>

              {/* Nearby Attractions */}
              <div className="border-t border-sand-200 pt-6">
                <h5 className="font-medium mb-4">Nearby Attractions</h5>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>• Lake Kournas - Crete's only freshwater lake</p>
                  <p>• Ancient Aptera - Archaeological site with stunning views</p>
                  <p>• Vamos Village - Traditional Cretan architecture</p>
                  <p>• Almyrida Beach - Family-friendly sandy shore</p>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="/images/Basseng_med_sjø.webp"
                alt="Pool with sea and olive groves view"
                className="w-full h-[600px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 lg:px-12">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-ocean-500 text-sm tracking-[0.2em] uppercase mb-4 font-medium">
            Inquire
          </p>
          <h4 className="font-serif text-3xl md:text-4xl mb-6">
            Begin your Cretan escape
          </h4>
          <p className="text-gray-600 leading-relaxed mb-12">
            We'd love to hear about your plans. Reach out to check availability or ask any questions.
          </p>
          
          <div className="space-y-6 mb-12">
            <a 
              href="mailto:hello@harikacreative.com" 
              className="flex items-center justify-center gap-3 text-gray-700 hover:text-ocean-500 transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>hello@harikacreative.com</span>
            </a>
            <a 
              href="tel:+306912345678" 
              className="flex items-center justify-center gap-3 text-gray-700 hover:text-ocean-500 transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>+30 691 234 5678</span>
            </a>
          </div>

          {/* Enhanced Contact Form */}
          <form className="space-y-6 max-w-lg mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="First name"
                className="w-full px-6 py-4 border border-sand-300 focus:outline-none focus:border-ocean-500 transition-colors"
              />
              <input
                type="text"
                placeholder="Last name"
                className="w-full px-6 py-4 border border-sand-300 focus:outline-none focus:border-ocean-500 transition-colors"
              />
            </div>
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-6 py-4 border border-sand-300 focus:outline-none focus:border-ocean-500 transition-colors"
            />
            <input
              type="tel"
              placeholder="Phone number (optional)"
              className="w-full px-6 py-4 border border-sand-300 focus:outline-none focus:border-ocean-500 transition-colors"
            />
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="date"
                placeholder="Check-in"
                className="w-full px-6 py-4 border border-sand-300 focus:outline-none focus:border-ocean-500 transition-colors"
              />
              <input
                type="date"
                placeholder="Check-out"
                className="w-full px-6 py-4 border border-sand-300 focus:outline-none focus:border-ocean-500 transition-colors"
              />
            </div>
            <textarea
              placeholder="Tell us about your travel plans"
              rows={5}
              className="w-full px-6 py-4 border border-sand-300 focus:outline-none focus:border-ocean-500 transition-colors resize-none"
            />
            <button 
              type="submit"
              className="w-full px-8 py-4 bg-ocean-500 text-white font-medium tracking-wide hover:bg-ocean-600 transition-colors"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-12 border-t border-sand-200">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
          <p className="font-serif text-xl mb-4">Liv's Hus</p>
          <p>© 2025 Hárika Creative. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
