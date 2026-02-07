"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { 
  Heart, 
  Brain, 
  Bone, 
  Baby, 
  Stethoscope,
  Ambulance,
  Eye,
  Ear,
  Shield,
  Activity,
  Users,
  Clock,
  ChevronRight,
  Phone
} from "lucide-react";

const departments = [
  {
    name: "Cardiology",
    icon: Heart,
    description: "Comprehensive heart care including diagnostics, treatment, and surgery for all cardiac conditions",
    detailedDescription: "Our cardiology department offers advanced cardiac care services including ECG, echocardiography, stress tests, cardiac catheterization, and bypass surgery. We have a team of experienced cardiologists and cardiac surgeons.",
    color: "text-red-600",
    bgColor: "bg-red-50",
    services: ["ECG & Echocardiography", "Stress Testing", "Cardiac Catheterization", "Bypass Surgery", "Pacemaker Implantation"],
    doctors: 12,
    beds: 40
  },
  {
    name: "Neurology",
    icon: Brain,
    description: "Expert diagnosis and treatment for brain, spinal cord, and nervous system disorders",
    detailedDescription: "The neurology department specializes in treating stroke, epilepsy, Parkinson's disease, multiple sclerosis, and other neurological conditions with advanced diagnostic and therapeutic facilities.",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    services: ["EEG & EMG", "CT & MRI Scan", "Stroke Treatment", "Epilepsy Management", "Neurosurgery"],
    doctors: 8,
    beds: 30
  },
  {
    name: "Orthopedics",
    icon: Bone,
    description: "Complete bone and joint care including trauma, sports injuries, and joint replacement surgery",
    detailedDescription: "Our orthopedic department provides comprehensive care for bone and joint disorders, including fractures, arthritis, sports injuries, and joint replacement surgeries using the latest techniques.",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    services: ["Joint Replacement", "Fracture Treatment", "Arthroscopy", "Spine Surgery", "Sports Medicine"],
    doctors: 10,
    beds: 35
  },
  {
    name: "Pediatrics",
    icon: Baby,
    description: "Specialized healthcare for infants, children, and adolescents with child-friendly facilities",
    detailedDescription: "The pediatrics department provides comprehensive healthcare for children from birth to adolescence, including vaccinations, growth monitoring, and treatment of childhood illnesses.",
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    services: ["Vaccination", "Growth Monitoring", "Pediatric Surgery", "Neonatal Care", "Child Development"],
    doctors: 15,
    beds: 25
  },
  {
    name: "General Medicine",
    icon: Stethoscope,
    description: "Primary healthcare for common illnesses and general health check-ups",
    detailedDescription: "Our general medicine department provides primary healthcare services, diagnosis and treatment of common diseases, and comprehensive health check-up packages for all age groups.",
    color: "text-green-600",
    bgColor: "bg-green-50",
    services: ["Health Check-ups", "Diabetes Management", "Hypertension Care", "Infectious Diseases", "Preventive Medicine"],
    doctors: 20,
    beds: 50
  },
  {
    name: "Emergency Medicine",
    icon: Ambulance,
    description: "24/7 emergency medical services with trauma care and critical care facilities",
    detailedDescription: "The emergency department is equipped to handle all types of medical emergencies with a dedicated team of emergency physicians, surgeons, and critical care specialists available 24/7.",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    services: ["24/7 Emergency Care", "Trauma Center", "ICU Care", "Ambulance Service", "Critical Care"],
    doctors: 18,
    beds: 20
  },
  {
    name: "Ophthalmology",
    icon: Eye,
    description: "Complete eye care including vision correction, cataract surgery, and retinal treatments",
    detailedDescription: "Our ophthalmology department provides comprehensive eye care services including vision testing, cataract surgery, glaucoma treatment, and retinal disorders management.",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    services: ["Cataract Surgery", "LASIK", "Glaucoma Treatment", "Retinal Surgery", "Vision Correction"],
    doctors: 6,
    beds: 15
  },
  {
    name: "ENT",
    icon: Ear,
    description: "Treatment for ear, nose, and throat conditions including head and neck surgery",
    detailedDescription: "The ENT department specializes in treating disorders of the ear, nose, throat, and head & neck region, including cochlear implants and endoscopic sinus surgery.",
    color: "text-teal-600",
    bgColor: "bg-teal-50",
    services: ["Cochlear Implants", "Sinus Surgery", "Voice Disorders", "Hearing Aids", "Head & Neck Surgery"],
    doctors: 7,
    beds: 20
  },
  {
    name: "Dermatology",
    icon: Shield,
    description: "Skin, hair, and nail treatments including cosmetic dermatology procedures",
    detailedDescription: "Our dermatology department offers medical and cosmetic dermatology services including treatment for skin diseases, acne, psoriasis, and cosmetic procedures.",
    color: "text-rose-600",
    bgColor: "bg-rose-50",
    services: ["Acne Treatment", "Psoriasis Care", "Cosmetic Dermatology", "Skin Cancer Surgery", "Laser Therapy"],
    doctors: 5,
    beds: 10
  },
  {
    name: "General Surgery",
    icon: Shield,
    description: "Comprehensive surgical services including laparoscopic and minimally invasive surgery",
    detailedDescription: "The general surgery department provides a wide range of surgical procedures using advanced techniques including laparoscopic surgery for minimal pain and faster recovery.",
    color: "text-gray-600",
    bgColor: "bg-gray-50",
    services: ["Laparoscopic Surgery", "Hernia Repair", "Gallbladder Surgery", "Appendectomy", "Breast Surgery"],
    doctors: 12,
    beds: 45
  },
  {
    name: "Dental",
    icon: Shield,
    description: "Complete dental care including orthodontics, endodontics, and cosmetic dentistry",
    detailedDescription: "Our dental department provides comprehensive oral healthcare including routine check-ups, orthodontic treatment, root canal therapy, and cosmetic dental procedures.",
    color: "text-cyan-600",
    bgColor: "bg-cyan-50",
    services: ["Orthodontics", "Root Canal Therapy", "Dental Implants", "Cosmetic Dentistry", "Oral Surgery"],
    doctors: 8,
    beds: 5
  },
  {
    name: "Nephrology",
    icon: Heart,
    description: "Kidney care including dialysis services and kidney transplant facilities",
    detailedDescription: "The nephrology department specializes in kidney diseases, dialysis services, and kidney transplantation with state-of-the-art facilities.",
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    services: ["Dialysis", "Kidney Transplant", "Kidney Biopsy", "Hemodialysis", "Peritoneal Dialysis"],
    doctors: 6,
    beds: 30
  }
];

export default function DepartmentsPage() {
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
              Our Departments
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-blue-100">
              Comprehensive medical services across 12 specialized departments with expert healthcare professionals
            </p>
          </motion.div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group cursor-pointer">
                  <CardHeader className="text-center pb-4">
                    <div className={`w-20 h-20 ${dept.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <dept.icon className={`h-10 w-10 ${dept.color}`} />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {dept.name}
                    </CardTitle>
                    <CardDescription className="text-gray-600 mt-2">
                      {dept.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Department Stats */}
                    <div className="flex justify-around text-center border-t border-b border-gray-100 py-3">
                      <div>
                        <div className="text-lg font-bold text-gray-900">{dept.doctors}</div>
                        <div className="text-xs text-gray-500">Doctors</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-900">{dept.beds}</div>
                        <div className="text-xs text-gray-500">Beds</div>
                      </div>
                    </div>

                    {/* Services */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Services:</h4>
                      <div className="flex flex-wrap gap-1">
                        {dept.services.slice(0, 3).map((service, serviceIndex) => (
                          <Badge key={serviceIndex} variant="secondary" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                        {dept.services.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{dept.services.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Users className="h-4 w-4 mr-2" />
                        View Doctors
                      </Button>
                      <Button size="sm" className="flex-1">
                        <Phone className="h-4 w-4 mr-2" />
                        Book Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Department Detail */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Department
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Learn more about our Cardiology Department - Center of Excellence
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="bg-gradient-to-br from-red-500 to-red-600 p-8 text-white">
                  <div className="flex items-center mb-6">
                    <Heart className="h-12 w-12 mr-4" />
                    <div>
                      <h3 className="text-2xl font-bold">Cardiology</h3>
                      <p className="text-red-100">Center of Excellence</p>
                    </div>
                  </div>
                  <p className="text-red-50 mb-6 leading-relaxed">
                    Our cardiology department is equipped with state-of-the-art technology and staffed by 
                    renowned cardiologists and cardiac surgeons. We provide comprehensive care for all heart 
                    conditions using the latest medical advances.
                  </p>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white bg-opacity-20 rounded-lg p-3">
                      <div className="text-2xl font-bold">5000+</div>
                      <div className="text-sm text-red-100">Surgeries Annually</div>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-lg p-3">
                      <div className="text-2xl font-bold">98%</div>
                      <div className="text-sm text-red-100">Success Rate</div>
                    </div>
                  </div>
                  <Button size="lg" className="bg-white text-red-600 hover:bg-red-50">
                    Explore Department
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
                
                <div className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Advanced Services</h4>
                  <div className="space-y-3">
                    {departments[0].services.map((service, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <span className="text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-red-50 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Clock className="h-5 w-5 text-red-600 mr-2" />
                      <h5 className="font-semibold text-gray-900">24/7 Emergency Cardiac Care</h5>
                    </div>
                    <p className="text-sm text-gray-600">
                      Our cardiac emergency team is always ready to handle heart attacks and other cardiac emergencies.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Emergency Services CTA */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Medical Attention?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Our emergency department is open 24/7 with specialist doctors always available
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                <Phone className="mr-2 h-5 w-5" />
                Emergency: +91-9876543210
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <Clock className="mr-2 h-5 w-5" />
                Book Appointment
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
