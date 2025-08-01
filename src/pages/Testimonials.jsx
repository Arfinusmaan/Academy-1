import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, Award, Trophy, Target, BookOpen } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Success Stories' },
    { id: 'jee', name: 'JEE Achievers' },
    { id: 'neet', name: 'NEET Qualifiers' },
    { id: 'board', name: 'Board Toppers' },
    { id: 'parents', name: 'Parent Reviews' }
  ];

  const testimonials = [
    // JEE Success Stories
    {
      id: 1,
      category: 'jee',
      name: 'Arjun Sharma',
      achievement: 'JEE Advanced AIR 47',
      college: 'IIT Delhi - Computer Science',
      image: 'https://images.pexels.com/photos/8199162/pexels-photo-8199162.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'Excellence Academy didn\'t just prepare me for JEE; it transformed my approach to problem-solving. The faculty\'s dedication, personalized attention, and comprehensive study material were instrumental in my success. The mock tests were particularly helpful in building exam temperament.',
      year: '2024',
      course: 'JEE Main & Advanced'
    },
    {
      id: 2,
      category: 'jee',
      name: 'Priya Patel',
      achievement: 'JEE Main 99.8 Percentile',
      college: 'IIT Bombay - Electrical Engineering',
      image: 'https://images.pexels.com/photos/7092613/pexels-photo-7092613.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'As a girl from a small town, I was initially intimidated by the competition. But Excellence Academy created such a supportive environment. The teachers were always available for doubt clearing, and the study groups helped me learn from my peers. Couldn\'t have done it without them!',
      year: '2024',
      course: 'JEE Complete Program'
    },
    {
      id: 3,
      category: 'jee',
      name: 'Rohit Kumar',
      achievement: 'JEE Advanced AIR 156',
      college: 'IIT Kanpur - Mechanical Engineering',
      image: 'https://images.pexels.com/photos/6325984/pexels-photo-6325984.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'I was a dropper and had lost confidence after my first attempt. Excellence Academy not only helped me with academics but also provided the emotional support I needed. The systematic approach and regular assessments helped me track my progress and stay motivated.',
      year: '2023',
      course: 'JEE Dropper Program'
    },

    // NEET Success Stories
    {
      id: 4,
      category: 'neet',
      name: 'Sneha Gupta',
      achievement: 'NEET AIR 245',
      college: 'AIIMS Delhi - MBBS',
      image: 'https://images.pexels.com/photos/7092367/pexels-photo-7092367.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'The biology faculty at Excellence Academy is phenomenal! They made complex concepts so easy to understand. The regular tests and NCERT focus helped me build a strong foundation. The mentorship program was a game-changer in my preparation strategy.',
      year: '2024',
      course: 'NEET Complete Program'
    },
    {
      id: 5,
      category: 'neet',
      name: 'Vikash Singh',
      achievement: 'NEET Score 680/720',
      college: 'JIPMER Pondicherry - MBBS',
      image: 'https://images.pexels.com/photos/5940820/pexels-photo-5940820.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'Coming from a Hindi medium background, I was worried about competing with English medium students. Excellence Academy provided materials in both languages and extra support sessions. The teachers believed in me even when I didn\'t believe in myself.',
      year: '2024',
      course: 'NEET Foundation Plus'
    },

    // Board Toppers
    {
      id: 6,
      category: 'board',
      name: 'Ananya Reddy',
      achievement: '98.2% in Class 12 CBSE',
      college: 'Delhi University - Economics Honors',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'Excellence Academy helped me balance board exam preparation with competitive exam prep perfectly. The teachers understood the pressure students face and provided strategies for time management and stress handling. The result speaks for itself!',
      year: '2024',
      course: 'Class 12 Board Excellence'
    },
    {
      id: 7,
      category: 'board',
      name: 'Karthik Nair',
      achievement: '96.8% in Class 12 State Board',
      college: 'IIT Madras - Engineering Physics',
      image: 'https://images.pexels.com/photos/5940836/pexels-photo-5940836.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'The integrated approach at Excellence Academy helped me excel in both board exams and JEE. The faculty created a perfect balance between conceptual understanding and exam technique. The peer learning environment was incredibly motivating.',
      year: '2023',
      course: 'Integrated Board + JEE'
    },

    // Parent Reviews
    {
      id: 8,
      category: 'parents',
      name: 'Mrs. Rajesh Sharma',
      achievement: 'Parent of JEE AIR 47',
      college: 'Arjun\'s Mother',
      image: 'https://images.pexels.com/photos/5940831/pexels-photo-5940831.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'As parents, we were initially skeptical about coaching institutes. But Excellence Academy proved us wrong. The regular parent-teacher meetings, progress reports, and the caring attitude of all staff members made us confident about our son\'s preparation. The results speak for themselves.',
      year: '2024',
      course: 'Parent Feedback'
    },
    {
      id: 9,
      category: 'parents',
      name: 'Mr. Suresh Patel',
      achievement: 'Parent of NEET Qualifier',
      college: 'Priya\'s Father',
      image: 'https://images.pexels.com/photos/5940719/pexels-photo-5940719.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'Excellence Academy is not just an institute; it\'s a family. The way they supported our daughter, especially being from a small town, was remarkable. The teachers went beyond academics to build her confidence and personality. We are forever grateful.',
      year: '2024',
      course: 'Parent Testimonial'
    },
    {
      id: 10,
      category: 'parents',
      name: 'Mrs. Lakshmi Reddy',
      achievement: 'Parent of Board Topper',
      college: 'Ananya\'s Mother',
      image: 'https://images.pexels.com/photos/5212320/pexels-photo-5212320.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'The holistic approach of Excellence Academy impressed us the most. They didn\'t just focus on academics but also on personality development and stress management. The discipline and values our daughter learned here will benefit her throughout life.',
      year: '2024',
      course: 'Parent Review'
    }
  ];

  const filteredTestimonials = selectedCategory === 'all' 
    ? testimonials 
    : testimonials.filter(testimonial => testimonial.category === selectedCategory);

  const featuredTestimonials = filteredTestimonials.slice(0, 6);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredTestimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredTestimonials.length) % featuredTestimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [featuredTestimonials.length]);

  const achievements = [
    { icon: Trophy, number: '2500+', label: 'JEE Selections', color: 'text-yellow-500' },
    { icon: Award, number: '1800+', label: 'NEET Qualifiers', color: 'text-green-500' },
    { icon: Target, number: '500+', label: 'Olympiad Winners', color: 'text-blue-500' },
    { icon: BookOpen, number: '98%', label: 'Board Results', color: 'text-purple-500' }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-teal-900 via-green-900 to-emerald-900">
        <div className="absolute inset-0 hero-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-shadow">
              Success Stories That
              <span className="block theme-text-primary">Inspire Excellence</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8">
              Discover how thousands of students achieved their dreams with Excellence Academy. 
              These aren't just testimonials - they're proof of what's possible when dedication meets expert guidance.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white">
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Real Success Stories</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Verified Results</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Life-Changing Impact</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Achievement Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <achievement.icon className={`h-8 w-8 ${achievement.color}`} />
                  </div>
                  <div className="text-3xl font-bold theme-text-primary mb-2">{achievement.number}</div>
                  <div className="text-gray-600 font-medium">{achievement.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial Carousel */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
              Featured Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hear directly from our achievers about their journey, challenges, and how Excellence Academy made the difference.
            </p>
          </AnimatedSection>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="text-center lg:text-left">
                      <Quote className="h-12 w-12 theme-text-primary mb-6 mx-auto lg:mx-0" />
                      <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 italic">
                        "{featuredTestimonials[currentSlide]?.text}"
                      </p>
                      
                      <div className="flex items-center justify-center lg:justify-start space-x-1 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
                              i < featuredTestimonials[currentSlide]?.rating
                                ? 'text-yellow-500 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>

                      <div className="text-center lg:text-left">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {featuredTestimonials[currentSlide]?.name}
                        </h3>
                        <p className="theme-text-primary font-semibold mb-1">
                          {featuredTestimonials[currentSlide]?.achievement}
                        </p>
                        <p className="text-gray-600 mb-2">
                          {featuredTestimonials[currentSlide]?.college}
                        </p>
                        <p className="text-sm text-gray-500">
                          {featuredTestimonials[currentSlide]?.course} • Class of {featuredTestimonials[currentSlide]?.year}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <div className="relative">
                        <img
                          src={featuredTestimonials[currentSlide]?.image}
                          alt={featuredTestimonials[currentSlide]?.name}
                          className="w-80 h-80 object-cover rounded-2xl shadow-lg"
                        />
                        <div className="absolute -bottom-6 -right-6 theme-bg-primary text-white p-4 rounded-2xl shadow-xl">
                          <div className="text-2xl font-bold">{featuredTestimonials[currentSlide]?.year}</div>
                          <div className="text-sm">Success Year</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Slide Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {featuredTestimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentSlide ? 'theme-bg-primary' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white sticky top-16 z-40 shadow-sm">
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
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold theme-text-primary-dark mb-4">
              More Success Stories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every student has a unique journey. Explore more testimonials from our achievers across different programs.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTestimonials.slice(6).map((testimonial, index) => (
              <AnimatedSection key={testimonial.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl shadow-lg p-6 card-hover h-full flex flex-col"
                >
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 object-cover rounded-full mr-4"
                    />
                    <div>
                      <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                      <p className="theme-text-primary text-sm font-semibold">{testimonial.achievement}</p>
                      <p className="text-gray-600 text-sm">{testimonial.college}</p>
                    </div>
                  </div>

                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating
                            ? 'text-yellow-500 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-gray-700 leading-relaxed flex-1 mb-4">
                    "{testimonial.text}"
                  </p>

                  <div className="pt-4 border-t border-gray-100 text-sm text-gray-500">
                    {testimonial.course} • Class of {testimonial.year}
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials Section (Placeholder) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
              Video Testimonials
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Watch our achievers share their success journey in their own words. 
              These heartfelt stories showcase the transformation that happens at Excellence Academy.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((video, index) => (
              <AnimatedSection key={video} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-gray-100 aspect-video rounded-2xl flex items-center justify-center cursor-pointer card-hover"
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <div className="w-0 h-0 border-l-8 border-l-gray-800 border-y-4 border-y-transparent ml-1"></div>
                    </div>
                    <p className="text-gray-600 font-medium">Success Story #{video}</p>
                    <p className="text-sm text-gray-500">Click to play</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 theme-bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Write Your Success Story?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join thousands of successful students who chose Excellence Academy. Your achievement story could be next!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl"
              >
                Start Your Journey Today
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-gray-900 transition-colors"
              >
                Book Free Counseling
              </motion.button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;