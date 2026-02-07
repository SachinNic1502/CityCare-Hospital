"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { 
  Phone, 
  Clock, 
  Heart, 
  Users, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Calendar,
  MapPin,
  Ambulance
} from "lucide-react";

const healthTips = [
  "Stay hydrated - Drink at least 8 glasses of water daily",
  "Exercise regularly - 30 minutes of moderate activity most days",
  "Eat a balanced diet rich in fruits and vegetables",
  "Get 7-8 hours of quality sleep each night",
  "Practice good hand hygiene to prevent infections",
  "Manage stress through meditation or relaxation techniques",
  "Don't skip regular health check-ups and screenings",
  "Limit processed foods and added sugars in your diet",
  "Maintain a healthy weight for your age and height",
  "Avoid smoking and limit alcohol consumption",
  "Protect your skin with sunscreen when outdoors",
  "Take regular breaks when working at a computer"
];

const doctorAvailability = [
  {
    name: "Dr. Rajesh Kumar",
    specialization: "Cardiology",
    status: "Available",
    time: "9:00 AM - 5:00 PM",
    color: "text-green-600"
  },
  {
    name: "Dr. Sarah Johnson", 
    specialization: "Neurology",
    status: "Available",
    time: "10:00 AM - 6:00 PM",
    color: "text-green-600"
  },
  {
    name: "Dr. Michael Chen",
    specialization: "Orthopedics",
    status: "On Leave",
    time: "Next Available: Tomorrow",
    color: "text-red-600"
  },
  {
    name: "Dr. Emily Rodriguez",
    specialization: "Pediatrics", 
    status: "Available",
    time: "8:00 AM - 4:00 PM",
    color: "text-green-600"
  },
  {
    name: "Dr. James Wilson",
    specialization: "General Medicine",
    status: "Available",
    time: "9:00 AM - 7:00 PM",
    color: "text-green-600"
  },
  {
    name: "Dr. Lisa Anderson",
    specialization: "Ophthalmology",
    status: "In Surgery",
    time: "Available after 3:00 PM",
    color: "text-orange-600"
  }
];

const emergencyServices = [
  {
    title: "Emergency Room",
    status: "Open",
    capacity: "8/10 beds available",
    waitTime: "15-20 mins"
  },
  {
    title: "ICU",
    status: "Available", 
    capacity: "5/30 beds available",
    waitTime: "Immediate admission"
  },
  {
    title: "Ambulance Service",
    status: "Active",
    capacity: "3 ambulances ready",
    waitTime: "5-10 mins"
  },
  {
    title: "Blood Bank",
    status: "Available",
    capacity: "All blood groups available",
    waitTime: "Immediate"
  }
];

export default function EmergencyDisplayPage() {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const tipTimer = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % healthTips.length);
    }, 5000);

    return () => clearInterval(tipTimer);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const formatDateTime = (date: Date) => {
    return {
      date: date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      time: date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
    };
  };

  const { date, time } = formatDateTime(currentDateTime);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Header with Emergency Info */}
      <section className="bg-red-600 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
              className="text-center md:text-left mb-4 md:mb-0"
            >
              <div className="flex items-center justify-center md:justify-start mb-2">
                <AlertTriangle className="h-12 w-12 mr-4" />
                <h1 className="text-4xl md:text-6xl font-bold">
                  EMERGENCY
                </h1>
              </div>
              <div className="flex items-center justify-center md:justify-start">
                <Phone className="h-8 w-8 mr-3" />
                <span className="text-3xl md:text-5xl font-mono font-bold">
                  +91-9876543210
                </span>
              </div>
            </motion.div>
            
            <div className="text-center md:text-right">
              <div className="text-2xl md:text-3xl mb-2">{date}</div>
              <div className="text-4xl md:text-5xl font-mono font-bold">{time}</div>
              <Button
                onClick={toggleFullscreen}
                variant="outline"
                className="mt-4 border-white text-white hover:bg-white hover:text-black"
              >
                {isFullscreen ? "Exit Fullscreen" : "Fullscreen Mode"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="flex flex-col lg:flex-row h-screen">
        {/* Left Column - Health Tips */}
        <section className="lg:w-1/3 bg-gradient-to-b from-blue-900 to-blue-800 p-6">
          <div className="h-full flex flex-col">
            <div className="flex items-center mb-6">
              <Heart className="h-8 w-8 mr-3" />
              <h2 className="text-2xl font-bold">Health Tips</h2>
            </div>
            
            <motion.div
              key={currentTipIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex-1 flex items-center justify-center"
            >
              <div className="text-center">
                <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-10 w-10" />
                </div>
                <p className="text-xl md:text-2xl leading-relaxed">
                  {healthTips[currentTipIndex]}
                </p>
              </div>
            </motion.div>
            
            <div className="flex justify-center space-x-2 mt-6">
              {healthTips.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentTipIndex ? "bg-white" : "bg-white bg-opacity-50"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Middle Column - Doctor Availability */}
        <section className="lg:w-1/3 bg-gradient-to-b from-green-900 to-green-800 p-6">
          <div className="h-full flex flex-col">
            <div className="flex items-center mb-6">
              <Users className="h-8 w-8 mr-3" />
              <h2 className="text-2xl font-bold">Doctor Availability</h2>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4">
              {doctorAvailability.map((doctor, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">{doctor.name}</h3>
                    <div className="flex items-center">
                      {doctor.status === "Available" && <CheckCircle className="h-5 w-5 text-green-400 mr-2" />}
                      {doctor.status === "On Leave" && <AlertTriangle className="h-5 w-5 text-red-400 mr-2" />}
                      {doctor.status === "In Surgery" && <Clock className="h-5 w-5 text-orange-400 mr-2" />}
                      <span className={`font-medium ${doctor.color}`}>
                        {doctor.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 mb-1">{doctor.specialization}</p>
                  <p className="text-xs text-gray-400">{doctor.time}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Right Column - Emergency Services */}
        <section className="lg:w-1/3 bg-gradient-to-b from-orange-900 to-orange-800 p-6">
          <div className="h-full flex flex-col">
            <div className="flex items-center mb-6">
              <Activity className="h-8 w-8 mr-3" />
              <h2 className="text-2xl font-bold">Emergency Services</h2>
            </div>
            
            <div className="flex-1 space-y-4">
              {emergencyServices.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">{service.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      service.status === "Available" || service.status === "Open" || service.status === "Active"
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                    }`}>
                      {service.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 mb-1">{service.capacity}</p>
                  <p className="text-xs text-gray-400 flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {service.waitTime}
                  </p>
                </motion.div>
              ))}
            </div>
            
            {/* Quick Actions */}
            <div className="mt-6 space-y-3">
              <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4">
                <Ambulance className="h-5 w-5 mr-2" />
                CALL AMBULANCE
              </Button>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4">
                <Phone className="h-5 w-5 mr-2" />
                EMERGENCY DESK
              </Button>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Ticker */}
      <section className="bg-yellow-500 text-black py-3 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "-100%" }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="whitespace-nowrap"
          >
            <span className="font-semibold text-lg">
              🏥 CityCare Hospital - 24/7 Emergency Services Available | 
              📍 123 Healthcare Avenue, Medical District | 
              📞 Emergency: +91-9876543210 | 
              🚑 Ambulance Service Available | 
              💉 Blood Bank - All Groups Available | 
              🩺 Specialist Doctors Available Round the Clock | 
              🏥 Your Health, Our Priority 🏥
            </span>
          </motion.div>
        </div>
      </section>

      {/* Footer Info */}
      <footer className="bg-gray-900 text-white py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center mb-2 md:mb-0">
            <MapPin className="h-5 w-5 mr-2" />
            <span>123 Healthcare Avenue, Medical District, City - 560001</span>
          </div>
          <div className="flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            <span>Open 24/7 for Emergency Services</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
