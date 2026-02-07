"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { 
  Search, 
  Phone, 
  Mail, 
  Calendar,
  Star,
  Award,
  Heart,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Eye,
  Ear,
  Shield,
  ChevronRight
} from "lucide-react";

const doctors = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    specialization: "Cardiology",
    experience: "15+ years",
    qualification: "MBBS, MD, DM (Cardiology)",
    image: "doctor1",
    rating: 4.8,
    patients: 3500,
    available: "Mon-Sat",
    icon: Heart,
    color: "text-red-600",
    bgColor: "bg-red-50",
    education: ["AIIMS Delhi", "Harvard Medical School"],
    languages: ["English", "Hindi", "Tamil"],
    achievements: ["Best Cardiologist Award 2023", "50+ Research Papers"]
  },
  {
    id: 2,
    name: "Dr. Sarah Johnson",
    specialization: "Neurology",
    experience: "12+ years",
    qualification: "MBBS, MD, DM (Neurology)",
    image: "doctor2",
    rating: 4.9,
    patients: 2800,
    available: "Mon-Fri",
    icon: Brain,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    education: ["Johns Hopkins", "Mayo Clinic"],
    languages: ["English", "Spanish", "French"],
    achievements: ["Neurology Excellence Award", "Pioneer in Stroke Treatment"]
  },
  {
    id: 3,
    name: "Dr. Michael Chen",
    specialization: "Orthopedics",
    experience: "18+ years",
    qualification: "MBBS, MS (Ortho), MCh",
    image: "doctor3",
    rating: 4.7,
    patients: 4200,
    available: "Mon-Sat",
    icon: Bone,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    education: ["Stanford Medical", "Oxford University"],
    languages: ["English", "Mandarin", "Cantonese"],
    achievements: ["Joint Replacement Expert", "1000+ Successful Surgeries"]
  },
  {
    id: 4,
    name: "Dr. Emily Rodriguez",
    specialization: "Pediatrics",
    experience: "10+ years",
    qualification: "MBBS, MD (Pediatrics)",
    image: "doctor4",
    rating: 4.9,
    patients: 3100,
    available: "Mon-Sat",
    icon: Baby,
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    education: ["Boston Children's Hospital", "Yale Medical"],
    languages: ["English", "Spanish", "Portuguese"],
    achievements: ["Best Pediatrician 2023", "Child Healthcare Advocate"]
  },
  {
    id: 5,
    name: "Dr. James Wilson",
    specialization: "General Medicine",
    experience: "20+ years",
    qualification: "MBBS, MD (General Medicine)",
    image: "doctor5",
    rating: 4.6,
    patients: 5000,
    available: "Mon-Sat",
    icon: Stethoscope,
    color: "text-green-600",
    bgColor: "bg-green-50",
    education: ["AIIMS Delhi", "Cleveland Clinic"],
    languages: ["English", "Hindi", "Bengali"],
    achievements: ["Excellence in Primary Care", "Public Health Champion"]
  },
  {
    id: 6,
    name: "Dr. Lisa Anderson",
    specialization: "Ophthalmology",
    experience: "8+ years",
    qualification: "MBBS, MS (Ophthalmology)",
    image: "doctor6",
    rating: 4.8,
    patients: 2200,
    available: "Mon-Fri",
    icon: Eye,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    education: ["Wilmer Eye Institute", "Bascom Palmer"],
    languages: ["English", "German", "French"],
    achievements: ["LASIK Specialist", "Vision Restoration Expert"]
  },
  {
    id: 7,
    name: "Dr. Robert Taylor",
    specialization: "ENT",
    experience: "14+ years",
    qualification: "MBBS, MS (ENT)",
    image: "doctor7",
    rating: 4.7,
    patients: 2600,
    available: "Mon-Sat",
    icon: Ear,
    color: "text-teal-600",
    bgColor: "bg-teal-50",
    education: ["KEM Hospital", "Royal ENT Hospital London"],
    languages: ["English", "Hindi", "Marathi"],
    achievements: ["Cochlear Implant Pioneer", "ENT Surgery Expert"]
  },
  {
    id: 8,
    name: "Dr. Maria Garcia",
    specialization: "Dermatology",
    experience: "11+ years",
    qualification: "MBBS, MD (Dermatology)",
    image: "doctor8",
    rating: 4.8,
    patients: 2900,
    available: "Mon-Fri",
    icon: Shield,
    color: "text-rose-600",
    bgColor: "bg-rose-50",
    education: ["Mayo Clinic", "Harvard Dermatology"],
    languages: ["English", "Spanish", "Italian"],
    achievements: ["Cosmetic Dermatology Expert", "Skin Cancer Specialist"]
  },
  {
    id: 9,
    name: "Dr. David Brown",
    specialization: "General Surgery",
    experience: "16+ years",
    qualification: "MBBS, MS (Surgery), MCh",
    image: "doctor9",
    rating: 4.7,
    patients: 3800,
    available: "Mon-Sat",
    icon: Shield,
    color: "text-gray-600",
    bgColor: "bg-gray-50",
    education: ["AIIMS Delhi", "Johns Hopkins Surgery"],
    languages: ["English", "Hindi", "Punjabi"],
    achievements: ["Laparoscopic Surgery Expert", "2000+ Surgeries"]
  }
];

const specializations = [
  "All Specializations",
  "Cardiology",
  "Neurology", 
  "Orthopedics",
  "Pediatrics",
  "General Medicine",
  "Ophthalmology",
  "ENT",
  "Dermatology",
  "General Surgery"
];

export default function DoctorsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("All Specializations");

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = selectedSpecialization === "All Specializations" ||
                                doctor.specialization === selectedSpecialization;
    return matchesSearch && matchesSpecialization;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Expert Doctors
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-blue-100">
              Meet our team of highly qualified and experienced medical professionals dedicated to your health
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search doctors by name or specialization..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by specialization" />
                </SelectTrigger>
                <SelectContent>
                  {specializations.map((spec) => (
                    <SelectItem key={spec} value={spec}>
                      {spec}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing <span className="font-semibold">{filteredDoctors.length}</span> doctors
            </p>
            <div className="flex gap-2">
              <Badge variant="outline" className="text-xs">
                <Star className="h-3 w-3 mr-1" />
                Top Rated
              </Badge>
              <Badge variant="outline" className="text-xs">
                <Award className="h-3 w-3 mr-1" />
                Award Winners
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group">
                  <CardHeader className="text-center pb-4">
                    <div className="relative">
                      <div className={`w-24 h-24 ${doctor.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <doctor.icon className={`h-12 w-12 ${doctor.color}`} />
                      </div>
                      <Badge className="absolute top-2 right-1/2 transform translate-x-16 bg-green-500">
                        Available
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {doctor.name}
                    </CardTitle>
                    <CardDescription className="text-gray-600 font-medium">
                      {doctor.specialization}
                    </CardDescription>
                    <div className="flex items-center justify-center space-x-4 mt-2">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-semibold">{doctor.rating}</span>
                      </div>
                      <div className="text-sm text-gray-500">
                        {doctor.experience}
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Qualification */}
                    <div className="text-center">
                      <p className="text-sm text-gray-600 font-medium">
                        {doctor.qualification}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="flex justify-around text-center border-t border-b border-gray-100 py-3">
                      <div>
                        <div className="text-lg font-bold text-gray-900">{doctor.patients}+</div>
                        <div className="text-xs text-gray-500">Patients</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-900">{doctor.available}</div>
                        <div className="text-xs text-gray-500">Available</div>
                      </div>
                    </div>

                    {/* Languages */}
                    <div>
                      <p className="text-xs text-gray-500 mb-2">Languages:</p>
                      <div className="flex flex-wrap gap-1">
                        {doctor.languages.slice(0, 3).map((lang, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Calendar className="h-4 w-4 mr-2" />
                        Book Now
                      </Button>
                      <Button variant="outline" size="sm" className="group-hover:bg-green-600 group-hover:text-white transition-colors">
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Mail className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No doctors found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Doctor Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Doctor of the Month
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Recognizing excellence in patient care and medical expertise
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-8 text-white">
                  <div className="flex items-center mb-6">
                    <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
                      <Heart className="h-10 w-10" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">Dr. Rajesh Kumar</h3>
                      <p className="text-blue-100">Senior Cardiologist</p>
                      <div className="flex items-center mt-2">
                        <Star className="h-5 w-5 text-yellow-400 fill-current" />
                        <span className="ml-1">4.8 Rating</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-blue-50 mb-6 leading-relaxed">
                    Dr. Rajesh Kumar has been recognized for his outstanding contributions to cardiac care 
                    and his compassionate approach to patient treatment. With over 15 years of experience, 
                    he has performed more than 5000 successful cardiac procedures.
                  </p>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white bg-opacity-20 rounded-lg p-3">
                      <div className="text-2xl font-bold">5000+</div>
                      <div className="text-sm text-blue-100">Procedures</div>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-lg p-3">
                      <div className="text-2xl font-bold">15+</div>
                      <div className="text-sm text-blue-100">Years Experience</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <Badge className="bg-yellow-400 text-yellow-900">Best Cardiologist 2023</Badge>
                    <Badge className="bg-green-400 text-green-900">Research Excellence</Badge>
                  </div>
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                    Book Appointment
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
                
                <div className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Achievements & Expertise</h4>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Award className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <h5 className="font-semibold text-gray-900">Best Cardiologist Award 2023</h5>
                        <p className="text-sm text-gray-600">Recognized by the Indian Medical Association</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Award className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <h5 className="font-semibold text-gray-900">50+ Research Papers</h5>
                        <p className="text-sm text-gray-600">Published in international medical journals</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Heart className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <h5 className="font-semibold text-gray-900">Pioneer in Minimally Invasive Cardiac Surgery</h5>
                        <p className="text-sm text-gray-600">Introduced advanced techniques in the region</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <h5 className="font-semibold text-gray-900 mb-2">Education & Training</h5>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• MBBS - AIIMS Delhi</li>
                      <li>• MD (Medicine) - AIIMS Delhi</li>
                      <li>• DM (Cardiology) - Harvard Medical School</li>
                      <li>• Fellowship in Interventional Cardiology - Mayo Clinic</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
