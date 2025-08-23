import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, BookOpen, Target, Star, TrendingUp, CheckCircle } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Home = () => {
  const [stats, setStats] = useState({ students: 0, success: 0, experience: 0 });

  useEffect(() => {
    const animateStats = () => {
      const duration = 2000;
      const steps = 50;
      const increment = {
        students: Math.ceil(25000 / steps),
        success: Math.ceil(95 / steps),
        experience: Math.ceil(15 / steps)
      };

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        setStats({
          students: Math.min(currentStep * increment.students, 25000),
          success: Math.min(currentStep * increment.success, 95),
          experience: Math.min(currentStep * increment.experience, 15)
        });

        if (currentStep >= steps) clearInterval(timer);
      }, duration / steps);
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateStats();
        observer.disconnect();
      }
    });

    const statsSection = document.getElementById('stats-section');
    if (statsSection) observer.observe(statsSection);

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Award,
      title: 'Expert Faculty',
      description: 'Learn from IIT-JEE & NEET toppers with years of teaching experience'
    },
    {
      icon: Target,
      title: 'Personalized Learning',
      description: 'Customized study plans tailored to each student\'s strengths and weaknesses'
    },
    {
      icon: TrendingUp,
      title: 'Proven Results',
      description: '95% success rate with thousands of students in top colleges nationwide'
    },
    {
      icon: BookOpen,
      title: 'Comprehensive Materials',
      description: 'Latest study materials, mock tests, and practice papers updated regularly'
    }
  ];

  const achievements = [
    { number: '2500+', label: 'JEE Selections' },
    { number: '1800+', label: 'NEET Qualifiers' },
    { number: '500+', label: 'Olympiad Winners' },
    { number: '98%', label: 'Board Results' }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center gradient-bg hero-pattern">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Content on the left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-left space-y-8"
          >
            <motion.h1 
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white text-shadow leading-tight"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Shape Your Future with
              <span className="block theme-text-primary">Excellence Academy</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-200 max-w-3xl leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              India's leading coaching institute for JEE, NEET, Board Exams, and Olympiads. 
              Join 25,000+ successful students who achieved their dreams with us.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-start items-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="theme-bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center space-x-2 hover:opacity-90 transition-opacity shadow-xl"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-gray-900 transition-colors"
              >
                Watch Success Stories
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Image on the right */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex-1 flex justify-center lg:justify-end"
          >
            <img
              src="https://images.pexels.com/photos/5940721/pexels-photo-5940721.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Students studying"
              className="rounded-2xl shadow-2xl max-w-md lg:max-w-lg w-full float-animation"
            />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <AnimatedSection delay={0.1}>
              <div className="space-y-2">
                <div className="text-5xl font-bold theme-text-primary">{stats.students.toLocaleString()}+</div>
                <div className="text-gray-600 font-medium">Happy Students</div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="space-y-2">
                <div className="text-5xl font-bold theme-text-primary">{stats.success}%</div>
                <div className="text-gray-600 font-medium">Success Rate</div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.3}>
              <div className="space-y-2">
                <div className="text-5xl font-bold theme-text-primary">{stats.experience}+</div>
                <div className="text-gray-600 font-medium">Years Experience</div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
              Why Choose Excellence Academy?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We don't just teach; we mentor, guide, and transform students into confident achievers 
              ready to conquer any challenge.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white p-6 rounded-2xl shadow-lg card-hover text-center h-full"
                >
                  <div className="theme-bg-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 theme-bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Achievements Speak Volumes
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Numbers don't lie. See how our students have excelled across various competitive exams and secured their dream careers.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {achievement.number}
                  </div>
                  <div className="text-white/80 font-medium">{achievement.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Future?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join thousands of students who trusted us with their dreams. Your success story starts here.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="theme-bg-primary text-white px-10 py-4 rounded-full font-bold text-lg inline-flex items-center space-x-2 hover:opacity-90 transition-opacity shadow-xl"
            >
              <span>Book Free Counseling</span>
              <ArrowRight className="h-5 w-5" />
            </motion.button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;