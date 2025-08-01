import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Users, Award, Star, ArrowRight, CheckCircle, Calendar } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Courses = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Courses' },
    { id: 'jee', name: 'JEE Preparation' },
    { id: 'neet', name: 'NEET Preparation' },
    { id: 'board', name: 'Board Exams' },
    { id: 'olympiad', name: 'Olympiads' }
  ];

  const courses = [
    {
      id: 1,
      title: 'JEE Main & Advanced Complete',
      category: 'jee',
      duration: '2 Years',
      students: '2500+',
      rating: 4.9,
      price: '₹1,20,000',
      originalPrice: '₹1,50,000',
      image: 'https://images.pexels.com/photos/5940721/pexels-photo-5940721.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: [
        'Complete JEE syllabus coverage',
        'Weekly mock tests & analysis',
        'Doubt clearing sessions',
        'Personal mentorship',
        'Study materials & DPPs'
      ],
      highlights: ['Top Faculty', 'Live Classes', '24/7 Support', 'Guaranteed Results'],
      batch: 'Starting Jan 2025'
    },
    {
      id: 2,
      title: 'NEET Complete Program',
      category: 'neet',
      duration: '2 Years',
      students: '1800+',
      rating: 4.8,
      price: '₹1,00,000',
      originalPrice: '₹1,25,000',
      image: 'https://images.pexels.com/photos/5940831/pexels-photo-5940831.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: [
        'NCERT + Advanced concepts',
        'Biology practical sessions',
        'Previous years analysis',
        'Medical career guidance',
        'Scholarship support'
      ],
      highlights: ['Medical Experts', 'Lab Access', 'Career Counseling', 'High Success Rate'],
      batch: 'Starting Feb 2025'
    },
    {
      id: 3,
      title: 'Class 12 Board Excellence',
      category: 'board',
      duration: '1 Year',
      students: '3000+',
      rating: 4.9,
      price: '₹60,000',
      originalPrice: '₹75,000',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: [
        'Board exam pattern focus',
        'Sample papers & mock tests',
        'Practical exam preparation',
        'Time management skills',
        'Board toppers mentorship'
      ],
      highlights: ['Board Experts', 'Regular Tests', 'Performance Tracking', '95%+ Results'],
      batch: 'Starting April 2025'
    },
    {
      id: 4,
      title: 'Class 11 Foundation Plus',
      category: 'board',
      duration: '1 Year',
      students: '2200+',
      rating: 4.7,
      price: '₹55,000',
      originalPrice: '₹70,000',
      image: 'https://images.pexels.com/photos/5940719/pexels-photo-5940719.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: [
        'Strong foundation building',
        'Conceptual clarity focus',
        'Regular assessments',
        'Parent-teacher meetings',
        'Study skill development'
      ],
      highlights: ['Foundation Focus', 'Concept Building', 'Regular Feedback', 'Parent Connect'],
      batch: 'Starting March 2025'
    },
    {
      id: 5,
      title: 'Physics Olympiad Mastery',
      category: 'olympiad',
      duration: '6 Months',
      students: '500+',
      rating: 4.8,
      price: '₹40,000',
      originalPrice: '₹50,000',
      image: 'https://images.pexels.com/photos/8199162/pexels-photo-8199162.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: [
        'Advanced problem solving',
        'International competition prep',
        'Research methodology',
        'Scientific thinking development',
        'Competition strategies'
      ],
      highlights: ['Advanced Level', 'Problem Solving', 'International Prep', 'Medal Winners'],
      batch: 'Starting May 2025'
    },
    {
      id: 6,
      title: 'Chemistry Olympiad Elite',
      category: 'olympiad',
      duration: '6 Months',
      students: '400+',
      rating: 4.7,
      price: '₹38,000',
      originalPrice: '₹48,000',
      image: 'https://images.pexels.com/photos/5940820/pexels-photo-5940820.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: [
        'Laboratory techniques',
        'Theoretical concepts mastery',
        'Competition problem solving',
        'Research project guidance',
        'International exposure'
      ],
      highlights: ['Lab Training', 'Theory Mastery', 'Research Focus', 'Global Exposure'],
      batch: 'Starting June 2025'
    },
    {
      id: 7,
      title: 'JEE Crash Course',
      category: 'jee',
      duration: '6 Months',
      students: '1200+',
      rating: 4.6,
      price: '₹80,000',
      originalPrice: '₹1,00,000',
      image: 'https://images.pexels.com/photos/5940836/pexels-photo-5940836.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: [
        'Intensive revision program',
        'High-yield topics focus',
        'Daily practice sessions',
        'Quick doubt resolution',
        'Exam strategies'
      ],
      highlights: ['Intensive Mode', 'Quick Results', 'Focused Approach', 'Last Mile Prep'],
      batch: 'Starting July 2025'
    },
    {
      id: 8,
      title: 'NEET Dropper Program',
      category: 'neet',
      duration: '1 Year',
      students: '800+',
      rating: 4.8,
      price: '₹90,000',
      originalPrice: '₹1,10,000',
      image: 'https://images.pexels.com/photos/7092613/pexels-photo-7092613.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: [
        'Comprehensive revision',
        'Weakness identification',
        'Motivation & counseling',
        'Previous year analysis',
        'Success guarantee'
      ],
      highlights: ['Second Chance', 'Comprehensive', 'Motivational', 'Success Focus'],
      batch: 'Starting August 2025'
    }
  ];

  const filteredCourses = selectedCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === selectedCategory);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        <div className="absolute inset-0 hero-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-shadow">
              Comprehensive Courses for
              <span className="block theme-text-primary">Every Aspiration</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8">
              From JEE and NEET to Board Exams and Olympiads - discover the perfect program 
              that aligns with your academic goals and propels you toward success.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white">
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">8+ Course Categories</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Expert Faculty</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Proven Results</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Course Categories */}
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

      {/* Courses Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold theme-text-primary-dark mb-4">
              Choose Your Path to Success
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Each course is meticulously designed by experts and tailored to help you achieve your specific academic goals.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredCourses.map((course, index) => (
              <AnimatedSection key={course.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover h-full flex flex-col"
                >
                  <div className="relative">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold theme-text-primary">
                        {course.batch}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm font-semibold">{course.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{course.title}</h3>
                    
                    <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{course.students}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {course.highlights.map((highlight, idx) => (
                        <span key={idx} className="bg-gray-100 px-2 py-1 rounded-full text-xs font-medium text-gray-700">
                          {highlight}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-2 mb-6 flex-1">
                      {course.features.slice(0, 3).map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 theme-text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                      {course.features.length > 3 && (
                        <div className="text-sm theme-text-primary font-medium">
                          +{course.features.length - 3} more features
                        </div>
                      )}
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl font-bold theme-text-primary">{course.price}</span>
                            <span className="text-lg text-gray-500 line-through">{course.originalPrice}</span>
                          </div>
                          <div className="text-sm text-gray-600">Complete Program</div>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full theme-bg-primary text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:opacity-90 transition-opacity"
                      >
                        <span>Enroll Now</span>
                        <ArrowRight className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Courses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
                Why Our Courses Stand Out?
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Our courses are not just about syllabus completion - they're comprehensive learning experiences 
                designed to build confidence, analytical thinking, and examination excellence.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="theme-bg-primary w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Faculty</h3>
                    <p className="text-gray-600">Learn from IIT-JEE and NEET toppers with proven teaching experience.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="theme-bg-primary w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Comprehensive Materials</h3>
                    <p className="text-gray-600">Updated study materials, DPPs, and mock tests aligned with latest patterns.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="theme-bg-primary w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Personal Attention</h3>
                    <p className="text-gray-600">Small batch sizes ensuring individual focus and doubt clearing.</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/5940836/pexels-photo-5940836.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Students learning"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs">
                  <div className="text-3xl font-bold theme-text-primary mb-2">95%</div>
                  <div className="text-gray-600">of our students achieve their target scores in competitive exams</div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 theme-bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Begin Your Success Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Don't wait for the perfect moment. Start your preparation today and join thousands of successful students.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl"
              >
                Book Free Demo Class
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

export default Courses;