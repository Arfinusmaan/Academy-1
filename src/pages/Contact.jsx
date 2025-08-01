import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, Phone, Mail, Clock, Send, User, MessageSquare, 
  Calendar, ArrowRight, Facebook, Twitter, Instagram, Youtube,
  CheckCircle, Award, Users, BookOpen
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preferredTime: '',
    inquiryType: 'general'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Our Campus',
      details: [
        '123 Education Street, Learning City - 110001',
        'Near Metro Station, Sector 15',
        'Delhi NCR, India'
      ],
      color: 'text-blue-500'
    },
    {
      icon: Phone,
      title: 'Call or WhatsApp',
      details: [
        '+91 98765 43210 (Admissions)',
        '+91 98765 43211 (Academic Support)',
        '+91 98765 43212 (General Inquiry)'
      ],
      color: 'text-green-500'
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: [
        'admissions@excellenceacademy.com',
        'info@excellenceacademy.com',
        'support@excellenceacademy.com'
      ],
      color: 'text-purple-500'
    },
    {
      icon: Clock,
      title: 'Operating Hours',
      details: [
        'Monday - Saturday: 8:00 AM - 8:00 PM',
        'Sunday: 10:00 AM - 6:00 PM',
        '24/7 Online Support Available'
      ],
      color: 'text-orange-500'
    }
  ];

  const campuses = [
    {
      name: 'Main Campus - Delhi',
      address: '123 Education Street, Learning City',
      phone: '+91 98765 43210',
      facilities: ['Smart Classrooms', 'Library', 'Labs', 'Cafeteria'],
      image: 'https://images.pexels.com/photos/5940721/pexels-photo-5940721.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      name: 'Branch Campus - Gurgaon',
      address: '456 Knowledge Avenue, Cyber City',
      phone: '+91 98765 43213',
      facilities: ['AC Classrooms', 'Study Hall', 'Computer Lab', 'Parking'],
      image: 'https://images.pexels.com/photos/5940831/pexels-photo-5940831.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      name: 'Branch Campus - Noida',
      address: '789 Success Boulevard, Sector 62',
      phone: '+91 98765 43214',
      facilities: ['Modern Facilities', 'Library', 'Labs', 'Food Court'],
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', followers: '25K+', color: 'text-blue-600' },
    { icon: Instagram, name: 'Instagram', followers: '15K+', color: 'text-pink-600' },
    { icon: Youtube, name: 'YouTube', followers: '50K+', color: 'text-red-600' },
    { icon: Twitter, name: 'Twitter', followers: '10K+', color: 'text-blue-400' }
  ];

  const faqItems = [
    {
      question: 'What are your admission requirements?',
      answer: 'We welcome students from class 9 onwards. Basic requirements include previous academic records and a simple aptitude test to help us understand your current level.'
    },
    {
      question: 'Do you offer online classes?',
      answer: 'Yes, we offer both online and offline modes. Our hybrid learning model provides flexibility while maintaining the quality of education.'
    },
    {
      question: 'What is your fee structure?',
      answer: 'Our fees vary by program. We offer flexible payment options and scholarships for deserving students. Please contact us for detailed fee information.'
    },
    {
      question: 'Do you provide study materials?',
      answer: 'Yes, we provide comprehensive study materials, practice papers, and access to our digital library with thousands of questions and solutions.'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900">
        <div className="absolute inset-0 hero-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-shadow">
              Get in Touch with
              <span className="block theme-text-primary">Excellence Academy</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8">
              Have questions about our programs? Need guidance for your career path? 
              Want to visit our campus? We're here to help you every step of the way.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white">
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Free Counseling</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Campus Tours</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">24/7 Support</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, number: '25,000+', label: 'Happy Students' },
              { icon: Award, number: '95%', label: 'Success Rate' },
              { icon: BookOpen, number: '50+', label: 'Expert Faculty' },
              { icon: MapPin, number: '5', label: 'Campus Locations' }
            ].map((stat, index) => (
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

      {/* Contact Information */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
              Multiple Ways to Reach Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Choose the most convenient way to connect with us. Our team is always ready to assist you.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white p-8 rounded-2xl shadow-lg card-hover text-center h-full"
                >
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <info.icon className={`h-8 w-8 ${info.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{info.title}</h3>
                  <div className="space-y-2">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-600 text-sm leading-relaxed">
                        {detail}
                      </p>
                    ))}
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <AnimatedSection>
              <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
                Send Us a Message
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Fill out the form below and our counselors will get back to you within 24 hours. 
                For urgent inquiries, please call us directly.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 theme-text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Quick Response</h3>
                    <p className="text-gray-600">We respond to all inquiries within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 theme-text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Personalized Guidance</h3>
                    <p className="text-gray-600">Get customized advice based on your goals</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 theme-text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Expert Counseling</h3>
                    <p className="text-gray-600">Connect with our experienced academic counselors</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:theme-ring-primary focus:theme-border-primary transition-colors"
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:theme-ring-primary focus:theme-border-primary transition-colors"
                          placeholder="Enter your email"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:theme-ring-primary focus:theme-border-primary transition-colors"
                          placeholder="Enter your phone number"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Inquiry Type
                      </label>
                      <select
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:theme-ring-primary focus:theme-border-primary transition-colors"
                      >
                        <option value="general">General Inquiry</option>
                        <option value="admission">Admission Information</option>
                        <option value="courses">Course Details</option>
                        <option value="fees">Fee Structure</option>
                        <option value="campus">Campus Visit</option>
                        <option value="support">Academic Support</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:theme-ring-primary focus:theme-border-primary transition-colors"
                        placeholder="Brief subject of your inquiry"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Message *
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3 top-4 h-5 w-5 text-gray-400" />
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={4}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:theme-ring-primary focus:theme-border-primary transition-colors"
                          placeholder="Please describe your inquiry in detail..."
                          required
                        ></textarea>
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Preferred Contact Time
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <select
                          name="preferredTime"
                          value={formData.preferredTime}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:theme-ring-primary focus:theme-border-primary transition-colors"
                        >
                          <option value="">Select preferred time</option>
                          <option value="morning">Morning (9 AM - 12 PM)</option>
                          <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                          <option value="evening">Evening (4 PM - 8 PM)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSubmitted}
                    className="w-full theme-bg-primary text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle className="h-5 w-5" />
                        <span>Message Sent!</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Campus Locations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
              Our Campus Locations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Visit any of our modern campuses equipped with state-of-the-art facilities and experienced faculty.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campuses.map((campus, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover h-full"
                >
                  <div className="h-48">
                    <img
                      src={campus.image}
                      alt={campus.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{campus.name}</h3>
                    <div className="flex items-start space-x-2 mb-3">
                      <MapPin className="h-5 w-5 theme-text-primary mt-1 flex-shrink-0" />
                      <p className="text-gray-600">{campus.address}</p>
                    </div>
                    <div className="flex items-center space-x-2 mb-4">
                      <Phone className="h-5 w-5 theme-text-primary" />
                      <p className="text-gray-600">{campus.phone}</p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-gray-900">Facilities:</h4>
                      <div className="flex flex-wrap gap-2">
                        {campus.facilities.map((facility, facilityIndex) => (
                          <span
                            key={facilityIndex}
                            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                          >
                            {facility}
                          </span>
                        ))}
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full mt-6 theme-bg-primary text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
                    >
                      <span>Schedule Visit</span>
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold theme-text-primary-dark mb-4">
              Find Us on Map
            </h2>
            <p className="text-lg text-gray-600">Locate our main campus and plan your visit</p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-gray-200 h-96 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg font-medium">Interactive Map</p>
                <p className="text-gray-500">123 Education Street, Learning City - 110001</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Social Media & FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Social Media */}
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold theme-text-primary-dark mb-6">
                Follow Us on Social Media
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Stay connected with us for daily updates, study tips, success stories, and live sessions.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-6 rounded-2xl shadow-lg card-hover cursor-pointer"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                        <social.icon className={`h-6 w-6 ${social.color}`} />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">{social.name}</div>
                        <div className="text-sm text-gray-600">{social.followers} followers</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            {/* FAQ */}
            <AnimatedSection delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-bold theme-text-primary-dark mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {faqItems.map((faq, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white p-6 rounded-2xl shadow-lg card-hover"
                  >
                    <h3 className="font-bold text-gray-900 mb-3">{faq.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                ))}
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
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Don't wait any longer. Contact us today and take the first step towards achieving your academic dreams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl flex items-center justify-center space-x-2"
              >
                <Phone className="h-5 w-5" />
                <span>Call Now</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-gray-900 transition-colors flex items-center justify-center space-x-2"
              >
                <Calendar className="h-5 w-5" />
                <span>Book Campus Visit</span>
              </motion.button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Contact;