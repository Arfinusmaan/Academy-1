import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Clock, ArrowRight, BookOpen, Target, TrendingUp, Lightbulb, Share2, Heart, MessageCircle } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Articles' },
    { id: 'study-tips', name: 'Study Tips' },
    { id: 'exam-prep', name: 'Exam Preparation' },
    { id: 'motivation', name: 'Motivation' },
    { id: 'success-stories', name: 'Success Stories' },
    { id: 'updates', name: 'Academy Updates' }
  ];

  const blogPosts = [
    {
      id: 1,
      category: 'study-tips',
      title: '10 Proven Study Techniques That Actually Work for JEE Preparation',
      excerpt: 'Discover scientifically-backed study methods that have helped thousands of students crack JEE with higher efficiency and better retention.',
      content: 'Active recall, spaced repetition, and the Feynman technique are just a few methods that can transform your study sessions...',
      author: 'Dr. Rajesh Kumar',
      date: '2024-01-15',
      readTime: '8 min read',
      image: 'https://images.pexels.com/photos/5940721/pexels-photo-5940721.jpeg?auto=compress&cs=tinysrgb&w=800',
      likes: 324,
      comments: 45,
      tags: ['JEE', 'Study Tips', 'Memory', 'Efficiency']
    },
    {
      id: 2,
      category: 'exam-prep',
      title: 'NEET 2025: Complete Preparation Strategy and Timeline',
      excerpt: 'A comprehensive month-by-month breakdown of NEET preparation with subject-wise strategies, mock test schedules, and revision plans.',
      content: 'Starting your NEET preparation requires a systematic approach. Here\'s how to plan your entire year effectively...',
      author: 'Dr. Priya Patel',
      date: '2024-01-12',
      readTime: '12 min read',
      image: 'https://images.pexels.com/photos/5940831/pexels-photo-5940831.jpeg?auto=compress&cs=tinysrgb&w=800',
      likes: 256,
      comments: 38,
      tags: ['NEET', 'Strategy', 'Timeline', 'Biology']
    },
    {
      id: 3,
      category: 'motivation',
      title: 'Overcoming Exam Anxiety: Mental Health Tips for Competitive Exam Students',
      excerpt: 'Learn practical techniques to manage stress, maintain mental health, and stay motivated during your competitive exam preparation journey.',
      content: 'Exam anxiety is real and affects millions of students. Here are proven psychological techniques to overcome it...',
      author: 'Prof. Meera Sharma',
      date: '2024-01-10',
      readTime: '6 min read',
      image: 'https://images.pexels.com/photos/7092613/pexels-photo-7092613.jpeg?auto=compress&cs=tinysrgb&w=800',
      likes: 189,
      comments: 67,
      tags: ['Mental Health', 'Anxiety', 'Motivation', 'Wellness']
    },
    {
      id: 4,
      category: 'success-stories',
      title: 'From 60% to IIT Delhi: Arjun\'s Incredible Transformation Journey',
      excerpt: 'Read how Arjun Sharma overcame academic struggles, developed effective study habits, and secured AIR 47 in JEE Advanced.',
      content: 'When Arjun joined Excellence Academy, he was struggling with basic concepts. Here\'s his complete transformation story...',
      author: 'Editorial Team',
      date: '2024-01-08',
      readTime: '10 min read',
      image: 'https://images.pexels.com/photos/8199162/pexels-photo-8199162.jpeg?auto=compress&cs=tinysrgb&w=800',
      likes: 412,
      comments: 93,
      tags: ['Success Story', 'JEE', 'Transformation', 'IIT Delhi']
    },
    {
      id: 5,
      category: 'study-tips',
      title: 'The Science of Effective Note-Taking: Methods That Boost Memory',
      excerpt: 'Explore research-backed note-taking techniques including Cornell method, mind mapping, and digital tools for better learning outcomes.',
      content: 'Good notes are the foundation of effective studying. Here are the methods that work best for science subjects...',
      author: 'Mr. Arjun Singh',
      date: '2024-01-05',
      readTime: '7 min read',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=800',
      likes: 178,
      comments: 29,
      tags: ['Note Taking', 'Memory', 'Study Skills', 'Organization']
    },
    {
      id: 6,
      category: 'exam-prep',
      title: 'Mock Test Analysis: How to Learn from Your Mistakes and Improve Scores',
      excerpt: 'Master the art of analyzing mock test results to identify weaknesses, track progress, and develop targeted improvement strategies.',
      content: 'Taking mock tests is just the first step. The real learning happens during analysis. Here\'s how to do it right...',
      author: 'Prof. Meera Sharma',
      date: '2024-01-03',
      readTime: '9 min read',
      image: 'https://images.pexels.com/photos/5940836/pexels-photo-5940836.jpeg?auto=compress&cs=tinysrgb&w=800',
      likes: 298,
      comments: 52,
      tags: ['Mock Tests', 'Analysis', 'Improvement', 'Strategy']
    },
    // Add more blog posts here
    {
      id: 7,
      category: 'updates',
      title: 'Excellence Academy Launches New AI-Powered Learning Platform',
      excerpt: 'Introducing our revolutionary AI-driven personalized learning system that adapts to each student\'s learning pace and style.',
      content: 'We\'re excited to announce the launch of our new AI-powered platform that will transform how students learn...',
      author: 'Academy Admin',
      date: '2024-01-01',
      readTime: '5 min read',
      image: 'https://images.pexels.com/photos/5940820/pexels-photo-5940820.jpeg?auto=compress&cs=tinysrgb&w=800',
      likes: 134,
      comments: 21,
      tags: ['AI', 'Technology', 'Learning Platform', 'Innovation']
    },
    {
      id: 8,
      category: 'motivation',
      title: 'The Power of Consistency: Small Daily Habits That Lead to Big Results',
      excerpt: 'Discover how tiny daily improvements compound over time to create extraordinary results in your academic journey.',
      content: 'Success isn\'t about massive changes overnight. It\'s about small, consistent actions that build momentum...',
      author: 'Dr. Rajesh Kumar',
      date: '2023-12-28',
      readTime: '6 min read',
      image: 'https://images.pexels.com/photos/5940719/pexels-photo-5940719.jpeg?auto=compress&cs=tinysrgb&w=800',
      likes: 267,
      comments: 41,
      tags: ['Consistency', 'Habits', 'Success', 'Motivation']
    }
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPost = blogPosts[0];
  const regularPosts = filteredPosts.slice(1);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-900 via-blue-900 to-cyan-900">
        <div className="absolute inset-0 hero-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-shadow">
              Knowledge Hub for
              <span className="block theme-text-primary">Academic Excellence</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8">
              Stay updated with expert insights, study strategies, success stories, and the latest trends 
              in competitive exam preparation. Your journey to success starts with the right knowledge.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white">
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Expert Insights</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Study Strategies</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="font-semibold">Success Stories</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold theme-text-primary-dark mb-4">
              Featured Article
            </h2>
            <p className="text-lg text-gray-600">Don't miss our most popular and impactful content</p>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-xl overflow-hidden card-hover"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="h-80 lg:h-auto">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="theme-bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold capitalize">
                      {featuredPost.category.replace('-', ' ')}
                    </span>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(featuredPost.date).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </div>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                    {featuredPost.title}
                  </h3>
                  
                  <p className="text-lg text-gray-600 leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-gray-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{featuredPost.author}</div>
                        <div className="flex items-center text-gray-500 text-sm">
                          <Clock className="h-4 w-4 mr-1" />
                          {featuredPost.readTime}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Heart className="h-4 w-4" />
                        <span className="text-sm">{featuredPost.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageCircle className="h-4 w-4" />
                        <span className="text-sm">{featuredPost.comments}</span>
                      </div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="theme-bg-primary text-white px-8 py-3 rounded-full font-semibold flex items-center space-x-2 hover:opacity-90 transition-opacity w-fit"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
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

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold theme-text-primary-dark mb-4">
              Latest Articles & Insights
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover valuable content to enhance your learning journey and academic success.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <AnimatedSection key={post.id} delay={index * 0.1}>
                <motion.article
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover h-full flex flex-col"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <span className="theme-text-primary text-sm font-semibold capitalize">
                        {post.category.replace('-', ' ')}
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(post.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 2).map((tag, tagIndex) => (
                        <span key={tagIndex} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <User className="h-4 w-4 text-gray-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 text-sm">{post.author}</div>
                          <div className="flex items-center text-gray-500 text-xs">
                            <Clock className="h-3 w-3 mr-1" />
                            {post.readTime}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Heart className="h-4 w-4" />
                          <span className="text-sm">{post.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="h-4 w-4" />
                          <span className="text-sm">{post.comments}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              </AnimatedSection>
            ))}
          </div>

          {regularPosts.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No articles found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold theme-text-primary-dark mb-6">
              Quick Learning Tips
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Bite-sized wisdom from our experts to boost your preparation immediately.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                tip: 'Set SMART Goals',
                description: 'Specific, Measurable, Achievable, Relevant, Time-bound goals increase success rate by 90%.'
              },
              {
                icon: Clock,
                tip: 'Time Blocking',
                description: 'Dedicate specific time slots for each subject to maintain focus and avoid burnout.'
              },
              {
                icon: TrendingUp,
                tip: 'Track Progress',
                description: 'Regular assessment helps identify strengths and weaknesses for targeted improvement.'
              },
              {
                icon: Lightbulb,
                tip: 'Active Learning',
                description: 'Teach concepts to others or create mind maps to improve retention by 70%.'
              }
            ].map((tip, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl shadow-lg card-hover text-center h-full"
                >
                  <div className="theme-bg-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <tip.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{tip.tip}</h3>
                  <p className="text-gray-600 leading-relaxed">{tip.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 theme-bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Never Miss an Update
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Subscribe to our newsletter and get the latest study tips, exam updates, and success strategies 
              delivered directly to your inbox every week.
            </p>
            
            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-full border-0 focus:ring-4 focus:ring-white/20 text-gray-900"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>
              <p className="text-white/70 text-sm mt-4">
                Join 10,000+ students already receiving our weekly insights. Unsubscribe anytime.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Blog;