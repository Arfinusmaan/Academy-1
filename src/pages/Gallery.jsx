import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Award, Users, Calendar, MapPin } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'campus', name: 'Campus Life' },
    { id: 'classes', name: 'Classrooms' },
    { id: 'events', name: 'Events & Celebrations' },
    { id: 'achievements', name: 'Achievements' },
    { id: 'labs', name: 'Labs & Facilities' }
  ];

  const images = [
    // Campus Life
    {
      id: 1,
      category: 'campus',
      title: 'Modern Campus Building',
      description: 'Our state-of-the-art campus designed for optimal learning environment',
      src: 'https://images.pexels.com/photos/5940721/pexels-photo-5940721.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Campus building exterior'
    },
    {
      id: 2,
      category: 'campus',
      title: 'Student Recreation Area',
      description: 'Spacious recreation area where students unwind between study sessions',
      src: 'https://images.pexels.com/photos/5940831/pexels-photo-5940831.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Students in recreation area'
    },
    {
      id: 3,
      category: 'campus',
      title: 'Library & Study Zone',
      description: 'Quiet study spaces with extensive collection of reference books',
      src: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Library interior'
    },

    // Classrooms
    {
      id: 4,
      category: 'classes',
      title: 'Interactive Smart Classrooms',
      description: 'Technology-enabled classrooms for enhanced learning experience',
      src: 'https://images.pexels.com/photos/5940719/pexels-photo-5940719.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Smart classroom with students'
    },
    {
      id: 5,
      category: 'classes',
      title: 'Physics Lecture Hall',
      description: 'Spacious lecture hall equipped with demonstration apparatus',
      src: 'https://images.pexels.com/photos/8199162/pexels-photo-8199162.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Physics lecture in progress'
    },
    {
      id: 6,
      category: 'classes',
      title: 'Mathematics Problem Solving',
      description: 'Students engaged in collaborative problem-solving sessions',
      src: 'https://images.pexels.com/photos/5940836/pexels-photo-5940836.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Math problem solving session'
    },

    // Events & Celebrations
    {
      id: 7,
      category: 'events',
      title: 'Annual Success Celebration',
      description: 'Celebrating our students achievements in JEE and NEET',
      src: 'https://images.pexels.com/photos/7092613/pexels-photo-7092613.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Success celebration event'
    },
    {
      id: 8,
      category: 'events',
      title: 'Science Exhibition',
      description: 'Students showcasing innovative science projects',
      src: 'https://images.pexels.com/photos/6325984/pexels-photo-6325984.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Science exhibition'
    },
    {
      id: 9,
      category: 'events',
      title: 'Motivational Seminar',
      description: 'Inspiring sessions by IIT-JEE toppers and successful alumni',
      src: 'https://images.pexels.com/photos/7092367/pexels-photo-7092367.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Motivational seminar'
    },

    // Achievements
    {
      id: 10,
      category: 'achievements',
      title: 'JEE Toppers Felicitation',
      description: 'Honoring our JEE Advanced rank holders',
      src: 'https://images.pexels.com/photos/5940820/pexels-photo-5940820.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'JEE toppers ceremony'
    },
    {
      id: 11,
      category: 'achievements',
      title: 'NEET Qualifiers Recognition',
      description: 'Celebrating medical aspirants who cleared NEET',
      src: 'https://images.pexels.com/photos/5212320/pexels-photo-5212320.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'NEET qualifiers recognition'
    },
    {
      id: 12,
      category: 'achievements',
      title: 'Olympiad Medal Winners',
      description: 'Our proud Olympiad champions with their medals',
      src: 'https://images.pexels.com/photos/5940845/pexels-photo-5940845.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Olympiad medal winners'
    },

    // Labs & Facilities
    {
      id: 13,
      category: 'labs',
      title: 'Advanced Physics Laboratory',
      description: 'Well-equipped physics lab for practical experiments',
      src: 'https://images.pexels.com/photos/5428833/pexels-photo-5428833.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Physics laboratory'
    },
    {
      id: 14,
      category: 'labs',
      title: 'Chemistry Research Lab',
      description: 'Modern chemistry lab with safety equipment and apparatus',
      src: 'https://images.pexels.com/photos/5428834/pexels-photo-5428834.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Chemistry laboratory'
    },
    {
      id: 15,
      category: 'labs',
      title: 'Biology Specimen Room',
      description: 'Comprehensive collection of biological specimens and models',
      src: 'https://images.pexels.com/photos/5428835/pexels-photo-5428835.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Biology specimen room'
    },
    {
      id: 16,
      category: 'labs',
      title: 'Computer Programming Lab',
      description: 'State-of-the-art computer lab for programming and digital learning',
      src: 'https://images.pexels.com/photos/5940852/pexels-photo-5940852.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Computer lab'
    }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(image => image.category === selectedCategory);

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % filteredImages.length
      : (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    
    setCurrentIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  const stats = [
    { icon: Users, number: '25,000+', label: 'Happy Students' },
    { icon: Award, number: '95%', label: 'Success Rate' },
    { icon: Calendar, number: '15+', label: 'Years Experience' },
    { icon: MapPin, number: '5', label: 'Campus Locations' }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900">
        <div className="absolute inset-0 hero-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-shadow">
              Glimpses of Excellence
              <span className="block theme-text-primary">At Our Academy</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8">
              Take a visual journey through our world-class facilities, vibrant campus life, 
              and the success stories that make Excellence Academy a premier educational destination.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white">
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Modern Facilities</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Vibrant Campus Life</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Success Stories</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="theme-bg-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold theme-text-primary mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-50 sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'theme-bg-primary text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                {category.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold theme-text-primary-dark mb-4">
              {categories.find(cat => cat.id === selectedCategory)?.name || 'All Photos'}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our facilities, campus life, and the journey of thousands of successful students.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <AnimatedSection key={image.id} delay={index * 0.05}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover cursor-pointer"
                  onClick={() => openLightbox(image, index)}
                >
                  <div className="relative h-64">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="font-bold text-lg mb-1">{image.title}</h3>
                        <p className="text-sm text-white/90 line-clamp-2">{image.description}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-5xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
              >
                <X className="h-8 w-8" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={() => navigateImage('prev')}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10"
              >
                <ChevronLeft className="h-10 w-10" />
              </button>

              <button
                onClick={() => navigateImage('next')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10"
              >
                <ChevronRight className="h-10 w-10" />
              </button>

              {/* Image */}
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />

              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white p-6 rounded-b-lg">
                <h3 className="text-2xl font-bold mb-2">{selectedImage.title}</h3>
                <p className="text-white/90 leading-relaxed">{selectedImage.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Call to Action */}
      <section className="py-20 theme-bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Experience Excellence Yourself
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Ready to be part of these success stories? Visit our campus and see why thousands of students choose Excellence Academy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl"
              >
                Schedule Campus Visit
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-gray-900 transition-colors"
              >
                Download Brochure
              </motion.button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Gallery;