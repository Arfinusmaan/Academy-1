import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, Calculator, Calendar, Users, CheckCircle, 
  ArrowRight, Phone, Mail, MapPin, Clock, Award,
  User, BookOpen, CreditCard, Download
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Admissions = () => {
  const [selectedCourse, setSelectedCourse] = useState('jee-main');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    class: '',
    course: 'jee-main',
    message: ''
  });

  const admissionSteps = [
    {
      step: 1,
      title: 'Enquiry & Counseling',
      description: 'Book a free counseling session to understand courses and career guidance',
      icon: Phone,
      duration: '30 mins'
    },
    {
      step: 2,
      title: 'Aptitude Test',
      description: 'Take our diagnostic test to assess your current preparation level',
      icon: FileText,
      duration: '2 hours'
    },
    {
      step: 3,
      title: 'Course Selection',
      description: 'Choose the perfect course based on your goals and test results',
      icon: BookOpen,
      duration: '15 mins'
    },
    {
      step: 4,
      title: 'Fee Payment',
      description: 'Complete admission with flexible payment options and scholarships',
      icon: CreditCard,
      duration: '10 mins'
    }
  ];

  const feeStructure = {
    'jee-main': {
      title: 'JEE Main & Advanced',
      duration: '2 Years',
      totalFee: '₹1,20,000',
      installments: [
        { term: 'Admission Fee', amount: '₹20,000', due: 'At Admission' },
        { term: '1st Installment', amount: '₹25,000', due: 'Month 1' },
        { term: '2nd Installment', amount: '₹25,000', due: 'Month 6' },
        { term: '3rd Installment', amount: '₹25,000', due: 'Month 12' },
        { term: '4th Installment', amount: '₹25,000', due: 'Month 18' }
      ],
      includes: [
        'Study Materials & DPPs',
        'Mock Tests & Analysis',
        'Doubt Clearing Sessions',
        'Personal Mentorship',
        'Online Portal Access'
      ]
    },
    'neet': {
      title: 'NEET Complete Program',
      duration: '2 Years',
      totalFee: '₹1,00,000',
      installments: [
        { term: 'Admission Fee', amount: '₹18,000', due: 'At Admission' },
        { term: '1st Installment', amount: '₹20,500', due: 'Month 1' },
        { term: '2nd Installment', amount: '₹20,500', due: 'Month 6' },
        { term: '3rd Installment', amount: '₹20,500', due: 'Month 12' },
        { term: '4th Installment', amount: '₹20,500', due: 'Month 18' }
      ],
      includes: [
        'NCERT + Advanced Materials',
        'Biology Lab Sessions',
        'Medical Career Guidance',
        'Previous Years Analysis',
        'Scholarship Support'
      ]
    },
    'board-12': {
      title: 'Class 12 Board Excellence',
      duration: '1 Year',
      totalFee: '₹60,000',
      installments: [
        { term: 'Admission Fee', amount: '₹15,000', due: 'At Admission' },
        { term: '1st Installment', amount: '₹15,000', due: 'Month 1' },
        { term: '2nd Installment', amount: '₹15,000', due: 'Month 4' },
        { term: '3rd Installment', amount: '₹15,000', due: 'Month 8' }
      ],
      includes: [
        'Board Pattern Materials',
        'Sample Papers & Mock Tests',
        'Practical Exam Prep',
        'Board Toppers Mentorship',
        'Performance Tracking'
      ]
    }
  };

  const scholarships = [
    {
      name: 'Merit Scholarship',
      eligibility: 'Top 10% in entrance test',
      benefit: 'Up to 50% fee waiver',
      icon: Award
    },
    {
      name: 'Need-Based Support',
      eligibility: 'Family income < ₹3 LPA',
      benefit: 'Up to 70% fee reduction',
      icon: Users
    },
    {
      name: 'Early Bird Discount',
      eligibility: 'Admission before Dec 31',
      benefit: '15% discount on total fee',
      icon: Calendar
    }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-green-900 via-teal-900 to-cyan-900">
        <div className="absolute inset-0 hero-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-shadow">
              Your Gateway to
              <span className="block theme-text-primary">Academic Excellence</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8">
              Join Excellence Academy and transform your dreams into reality. Simple admission process, 
              flexible payment options, and guaranteed results await you.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white">
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Easy Admission</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Flexible Payments</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Scholarship Available</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
              Simple 4-Step Admission Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We've made admissions hassle-free so you can focus on what matters most - your preparation and success.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {admissionSteps.map((step, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="relative bg-white p-6 rounded-2xl shadow-lg card-hover text-center"
                >
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="theme-bg-primary w-8 h-8 rounded-full flex items-center justify-center text-white font-bold">
                      {step.step}
                    </div>
                  </div>
                  
                  <div className="theme-bg-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 mt-4">
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-3">{step.description}</p>
                  <div className="inline-flex items-center space-x-1 text-sm theme-text-primary font-medium">
                    <Clock className="h-4 w-4" />
                    <span>{step.duration}</span>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="theme-bg-primary text-white px-8 py-4 rounded-full font-bold text-lg inline-flex items-center space-x-2 hover:opacity-90 transition-opacity shadow-xl"
            >
              <span>Start Your Admission</span>
              <ArrowRight className="h-5 w-5" />
            </motion.button>
          </AnimatedSection>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
              Transparent Fee Structure
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              No hidden charges, no surprises. Choose your course and see the complete fee breakdown with flexible payment options.
            </p>
          </AnimatedSection>

          {/* Course Selector */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.entries(feeStructure).map(([key, course]) => (
              <motion.button
                key={key}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCourse(key)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCourse === key
                    ? 'theme-bg-primary text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                {course.title}
              </motion.button>
            ))}
          </div>

          {/* Fee Details */}
          <AnimatedSection>
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="theme-bg-primary text-white p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{feeStructure[selectedCourse].title}</h3>
                    <p className="text-white/80">{feeStructure[selectedCourse].duration} Program</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">{feeStructure[selectedCourse].totalFee}</div>
                    <div className="text-white/80">Total Fee</div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Payment Schedule */}
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-6">Payment Schedule</h4>
                    <div className="space-y-4">
                      {feeStructure[selectedCourse].installments.map((installment, index) => (
                        <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100">
                          <div>
                            <div className="font-semibold text-gray-900">{installment.term}</div>
                            <div className="text-sm text-gray-600">{installment.due}</div>
                          </div>
                          <div className="font-bold theme-text-primary text-lg">{installment.amount}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* What's Included */}
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-6">What's Included</h4>
                    <div className="space-y-3">
                      {feeStructure[selectedCourse].includes.map((item, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 theme-text-primary flex-shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 theme-bg-primary text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                  >
                    Enroll Now
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 border-2 theme-border-primary theme-text-primary py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Brochure</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Scholarships */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
              Scholarship Opportunities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We believe deserving students should never be held back by financial constraints. 
              Explore our scholarship programs designed to support your educational journey.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {scholarships.map((scholarship, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg card-hover text-center h-full"
                >
                  <div className="theme-bg-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <scholarship.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{scholarship.name}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{scholarship.eligibility}</p>
                  <div className="theme-text-primary font-bold text-lg">{scholarship.benefit}</div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
              Start Your Application Today
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Fill out this form and our counselor will contact you within 24 hours to guide you through the admission process.
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-white rounded-2xl shadow-xl p-8">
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
                      Current Class *
                    </label>
                    <select
                      name="class"
                      value={formData.class}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:theme-ring-primary focus:theme-border-primary transition-colors"
                      required
                    >
                      <option value="">Select your class</option>
                      <option value="9">Class 9</option>
                      <option value="10">Class 10</option>
                      <option value="11">Class 11</option>
                      <option value="12">Class 12</option>
                      <option value="12-pass">12th Pass</option>
                      <option value="dropper">Dropper</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Course Interest *
                    </label>
                    <select
                      name="course"
                      value={formData.course}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:theme-ring-primary focus:theme-border-primary transition-colors"
                      required
                    >
                      <option value="jee-main">JEE Main & Advanced</option>
                      <option value="neet">NEET Complete Program</option>
                      <option value="board-11">Class 11 Foundation</option>
                      <option value="board-12">Class 12 Board Excellence</option>
                      <option value="olympiad">Olympiad Programs</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Additional Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:theme-ring-primary focus:theme-border-primary transition-colors"
                      placeholder="Tell us about your goals, previous preparation, or any specific questions..."
                    ></textarea>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full theme-bg-primary text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
                >
                  <span>Submit Application</span>
                  <ArrowRight className="h-5 w-5" />
                </motion.button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 theme-bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Need Help with Admissions?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Our admission counselors are here to help you make the right choice for your future. Get in touch today!
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <div className="text-center text-white">
                <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Call Us</h3>
                <p className="text-white/80 mb-2">Speak directly with our counselors</p>
                <p className="font-semibold">+91 98765 43210</p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="text-center text-white">
                <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Email Us</h3>
                <p className="text-white/80 mb-2">Get detailed information via email</p>
                <p className="font-semibold">admissions@excellenceacademy.com</p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="text-center text-white">
                <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Visit Us</h3>
                <p className="text-white/80 mb-2">Come for a campus tour</p>
                <p className="font-semibold">123 Education Street, Learning City</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;