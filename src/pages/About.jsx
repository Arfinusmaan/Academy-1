import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, BookOpen, Target, Heart, Globe, Lightbulb, Shield } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Student-Centric Approach',
      description: 'Every decision we make prioritizes student success and well-being above everything else.'
    },
    {
      icon: Globe,
      title: 'Global Standards',
      description: 'We maintain international teaching standards while staying rooted in Indian academic excellence.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation in Education',
      description: 'Constantly evolving our methods with the latest educational technology and research.'
    },
    {
      icon: Shield,
      title: 'Integrity & Trust',
      description: 'Building lasting relationships based on transparency, honesty, and genuine care for each student.'
    }
  ];

  const team = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Founder & Director',
      qualification: 'IIT Delhi, PhD Physics',
      experience: '20+ years',
      image: 'https://images.pexels.com/photos/6325984/pexels-photo-6325984.jpeg?auto=compress&cs=tinysrgb&w=400',
      specialization: 'JEE Physics, Educational Leadership'
    },
    {
      name: 'Prof. Meera Sharma',
      role: 'Academic Head',
      qualification: 'IIT Bombay, M.Tech Chemistry',
      experience: '15+ years',
      image: 'https://images.pexels.com/photos/7092613/pexels-photo-7092613.jpeg?auto=compress&cs=tinysrgb&w=400',
      specialization: 'NEET Chemistry, Curriculum Design'
    },
    {
      name: 'Mr. Arjun Singh',
      role: 'Mathematics Faculty Head',
      qualification: 'IIT Kanpur, B.Tech + M.Tech',
      experience: '12+ years',
      image: 'https://images.pexels.com/photos/8199162/pexels-photo-8199162.jpeg?auto=compress&cs=tinysrgb&w=400',
      specialization: 'JEE Mathematics, Problem Solving'
    },
    {
      name: 'Dr. Priya Patel',
      role: 'Biology Department Head',
      qualification: 'AIIMS Delhi, MD',
      experience: '18+ years',
      image: 'https://images.pexels.com/photos/7092367/pexels-photo-7092367.jpeg?auto=compress&cs=tinysrgb&w=400',
      specialization: 'NEET Biology, Medical Sciences'
    }
  ];

  const milestones = [
    { year: '2009', event: 'Excellence Academy founded with a vision to transform education' },
    { year: '2012', event: 'First batch of 100 students achieves 95% JEE success rate' },
    { year: '2015', event: 'Expanded to NEET coaching with state-of-the-art biology labs' },
    { year: '2018', event: 'Launched online learning platform reaching students nationwide' },
    { year: '2020', event: 'Pioneered hybrid learning model during pandemic' },
    { year: '2022', event: 'Celebrated 15,000+ successful selections across India' },
    { year: '2024', event: 'Opening new campuses in 5 major cities' }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <div className="absolute inset-0 hero-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-shadow">
                Transforming Dreams into
                <span className="block theme-text-primary">Achievements</span>
              </h1>
              <p className="text-xl text-gray-200 leading-relaxed mb-8">
                For over 15 years, Excellence Academy has been the cornerstone of educational excellence, 
                nurturing young minds and shaping the leaders of tomorrow. We believe every student has 
                the potential to achieve greatness.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <span className="text-white font-semibold">Since 2009</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <span className="text-white font-semibold">25,000+ Students</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                  <span className="text-white font-semibold">95% Success Rate</span>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/5940831/pexels-photo-5940831.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Students in classroom"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
                  <div className="flex items-center space-x-4">
                    <Award className="h-8 w-8 theme-text-primary" />
                    <div>
                      <div className="font-bold text-gray-900">Excellence Award</div>
                      <div className="text-sm text-gray-600">Best Coaching Institute 2024</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <AnimatedSection>
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <Target className="h-8 w-8 theme-text-primary" />
                  <h2 className="text-3xl font-bold theme-text-primary-dark">Our Mission</h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To provide world-class education that empowers students to excel in competitive examinations 
                  while developing critical thinking, creativity, and character. We strive to make quality 
                  education accessible to every deserving student, regardless of their background.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 theme-bg-primary rounded-full"></div>
                    <span className="text-gray-700">Personalized learning for every student</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 theme-bg-primary rounded-full"></div>
                    <span className="text-gray-700">Innovative teaching methodologies</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 theme-bg-primary rounded-full"></div>
                    <span className="text-gray-700">Holistic development approach</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <Lightbulb className="h-8 w-8 theme-text-primary" />
                  <h2 className="text-3xl font-bold theme-text-primary-dark">Our Vision</h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To be India's most trusted and innovative educational institution, recognized globally 
                  for excellence in competitive exam preparation and character building. We envision a 
                  future where every student reaches their full potential and contributes meaningfully to society.
                </p>
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <h3 className="font-bold text-gray-900 mb-3">Key Goals by 2030</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Reach 100,000+ students across India</li>
                    <li>• Maintain 98%+ success rate in all programs</li>
                    <li>• Launch international programs</li>
                    <li>• Establish scholarship programs for underprivileged students</li>
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              These fundamental principles guide everything we do and shape the culture of excellence 
              that defines our academy.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white p-8 rounded-2xl shadow-lg card-hover text-center h-full"
                >
                  <div className="theme-bg-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our team of experienced educators and industry experts are committed to your success. 
              Learn from the best minds in education.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover"
                >
                  <div className="h-64 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                    <p className="theme-text-primary font-semibold mb-2">{member.role}</p>
                    <p className="text-sm text-gray-600 mb-2">{member.qualification}</p>
                    <p className="text-sm text-gray-600 mb-3">{member.experience} Experience</p>
                    <p className="text-sm text-gray-700 font-medium">{member.specialization}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Journey of Excellence
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              From humble beginnings to becoming India's premier coaching institute - 
              here's how we've grown over the years.
            </p>
          </AnimatedSection>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-transparent via-purple-500 to-transparent h-full"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <div className={`flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20"
                      >
                        <div className="theme-text-primary font-bold text-2xl mb-2">{milestone.year}</div>
                        <p className="text-white leading-relaxed">{milestone.event}</p>
                      </motion.div>
                    </div>
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 theme-bg-primary rounded-full border-4 border-gray-900"></div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;