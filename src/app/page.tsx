"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import {
  Heart,
  Clock,
  Users,
  Shield,
  Phone,
  ChevronRight,
  Star,
  Ambulance,
  Stethoscope,
  Microscope,
  Baby,
  Brain,
  Bone,
  ArrowRight,
  Sparkles,
  Activity,
  Award,
  Calendar,
  MapPin,
} from "lucide-react";

const departments = [
  {
    name: "Cardiology",
    icon: Heart,
    description: "Advanced cardiac care with cutting-edge technology",
    color: "from-red-500 to-rose-600",
    lightColor: "bg-red-50",
  },
  {
    name: "Neurology",
    icon: Brain,
    description: "Expert neurological care and brain health solutions",
    color: "from-purple-500 to-violet-600",
    lightColor: "bg-purple-50",
  },
  {
    name: "Orthopedics",
    icon: Bone,
    description: "Complete bone and joint care with modern surgery",
    color: "from-blue-500 to-cyan-600",
    lightColor: "bg-blue-50",
  },
  {
    name: "Pediatrics",
    icon: Baby,
    description: "Specialized healthcare for children and infants",
    color: "from-pink-500 to-rose-500",
    lightColor: "bg-pink-50",
  },
  {
    name: "General Medicine",
    icon: Stethoscope,
    description: "Comprehensive primary healthcare services",
    color: "from-green-500 to-emerald-600",
    lightColor: "bg-green-50",
  },
  {
    name: "Emergency",
    icon: Ambulance,
    description: "24/7 emergency medical response team",
    color: "from-orange-500 to-amber-600",
    lightColor: "bg-orange-50",
  },
];

const keyHighlights = [
  {
    icon: Clock,
    title: "24/7 Emergency",
    description: "Round-the-clock emergency medical care",
    color: "bg-red-100 text-red-600"
  },
  {
    icon: Users,
    title: "Experienced Doctors",
    description: "Highly qualified medical professionals",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: Microscope,
    title: "Modern Equipment",
    description: "State-of-the-art medical technology",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: Shield,
    title: "Affordable Care",
    description: "Quality healthcare at reasonable prices",
    color: "bg-purple-100 text-purple-600"
  }
];

const stats = [
  { value: "50+", label: "Expert Doctors", icon: Users },
  { value: "25K+", label: "Patients Treated", icon: Activity },
  { value: "15+", label: "Years Experience", icon: Award },
  { value: "99%", label: "Success Rate", icon: Star },
];

const newsAnnouncements = [
  "🏥 New Cardiology Wing Opening Next Month",
  "💉 Free Health Check-up Camp This Sunday",
  "👨‍⚕️ Dr. Sarah Johnson joins Neurology Department",
  "🔬 Advanced MRI Scanner now available",
  "💉 COVID-19 Vaccination Drive - Book Now",
];

export default function HomePage() {
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "Excellence in Healthcare",
      subtitle: "Your Health, Our Priority",
      description: "Providing world-class medical care with compassion and innovation",
      image: "hospital"
    },
    {
      title: "Expert Medical Team",
      subtitle: "Experienced Doctors",
      description: "Highly qualified specialists dedicated to your well-being",
      image: "doctors"
    },
    {
      title: "Advanced Technology",
      subtitle: "Modern Medical Equipment",
      description: "State-of-the-art facilities for accurate diagnosis and treatment",
      image: "technology"
    }
  ];

  useEffect(() => {
    const newsInterval = setInterval(() => {
      setCurrentNewsIndex((prev) => (prev + 1) % newsAnnouncements.length);
    }, 3000);

    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => {
      clearInterval(newsInterval);
      clearInterval(slideInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navigation />

      {/* Modern Hero Section with Glassmorphism */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-20"></div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white mb-6"
              >
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Excellence in Healthcare</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                Your Health,
                <span className="block bg-gradient-to-r from-blue-200 to-white bg-clip-text text-transparent">
                  Our Priority
                </span>
              </h1>

              <p className="text-xl text-blue-100 mb-8 max-w-lg leading-relaxed">
                Experience world-class medical care with cutting-edge technology and compassionate healthcare professionals.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl shadow-blue-900/20 group px-8"
                  asChild
                >
                  <a href="/appointment">
                    Book Appointment
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/10 backdrop-blur-sm"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Emergency: +91-9876543210
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="flex gap-8 mt-12">
                {stats.slice(0, 3).map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="text-white"
                  >
                    <div className="text-3xl font-bold">{stat.value}</div>
                    <div className="text-sm text-blue-200">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Glass Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-3xl blur-2xl opacity-30 transform rotate-6"></div>
                <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg">
                      <Activity className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-lg">Live Status</h3>
                      <p className="text-blue-200 text-sm">All systems operational</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      { label: "Doctors Available", value: "24", color: "bg-green-500" },
                      { label: "Emergency Units", value: "8", color: "bg-blue-500" },
                      { label: "ICU Beds Free", value: "12", color: "bg-purple-500" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                        <span className="text-blue-100">{item.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-bold text-xl">{item.value}</span>
                          <div className={`w-3 h-3 rounded-full ${item.color} animate-pulse`}></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30">
                    <div className="flex items-center gap-2 text-amber-200">
                      <Clock className="w-5 h-5" />
                      <span className="text-sm font-medium">Average Wait Time: 15 mins</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* News Ticker - Modern Glass Style */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-600 py-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Badge className="bg-white text-blue-600 font-semibold px-3 py-1 shrink-0 shadow-lg">
              Latest
            </Badge>
            <div className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentNewsIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-white font-medium"
                >
                  {newsAnnouncements[currentNewsIndex]}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="hidden sm:flex gap-2">
              {newsAnnouncements.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentNewsIndex(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === currentNewsIndex ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Modern Cards */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 border-0 bg-gradient-to-br from-white to-slate-50">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                      <stat.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-4xl font-bold bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent mb-1">
                      {stat.value}
                    </div>
                    <div className="text-slate-600 text-sm font-medium">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Highlights Section - Modern */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Excellence in Healthcare
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We are committed to providing exceptional healthcare services with modern facilities and experienced medical professionals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyHighlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card className="h-full text-center hover:shadow-xl transition-all duration-300 border-0 shadow-lg shadow-slate-200/50">
                  <CardContent className="pt-8 pb-6">
                    <div className={`w-16 h-16 ${highlight.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                      <highlight.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {highlight.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments - Modern Grid with Hover Effects */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
              Our Specialties
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Medical Departments
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive healthcare services across multiple specialties with state-of-the-art facilities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Card className="h-full overflow-hidden border-0 shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
                  <div className={`h-2 bg-gradient-to-r ${dept.color}`}></div>
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 rounded-2xl ${dept.lightColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <dept.icon className={`w-8 h-8 bg-gradient-to-br ${dept.color} text-transparent`} style={{ stroke: "url(#gradient)" }} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {dept.name}
                    </h3>
                    <p className="text-slate-600 mb-6 leading-relaxed">{dept.description}</p>
                    <a
                      href="/appointment"
                      className="inline-flex items-center text-blue-600 font-semibold group-hover:gap-3 transition-all"
                    >
                      Book Now
                      <ChevronRight className="w-5 h-5" />
                    </a>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Modern Gradient */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30"></div>
        
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Book your appointment today and experience healthcare like never before.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl shadow-blue-900/30 px-8 text-lg group"
                asChild
              >
                <a href="/appointment">
                  Book Appointment
                  <Calendar className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 px-8 text-lg"
                asChild
              >
                <a href="/contact">
                  <MapPin className="mr-2 w-5 h-5" />
                  Visit Us
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
