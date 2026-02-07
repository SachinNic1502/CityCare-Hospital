"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { 
  Activity,
  Baby,
  Ambulance,
  Pill,
  Microscope,
  Shield,
  Brain,
  Heart,
  Clock,
  Users,
  CheckCircle,
  ChevronRight,
  Phone
} from "lucide-react";

const facilities = [
  {
    name: "Intensive Care Unit (ICU)",
    icon: Activity,
    description: "Advanced critical care facilities with 24/7 specialist monitoring and life support systems",
    detailedDescription: "Our ICU is equipped with the latest monitoring equipment, ventilators, and life support systems. Staffed by intensivists and critical care nurses around the clock.",
    features: ["24/7 Specialist Monitoring", "Advanced Ventilators", "Isolation Rooms", "Bedside Monitoring", "Emergency Response Team"],
    capacity: "30 Beds",
    technology: "Advanced Life Support Systems",
    color: "text-red-600",
    bgColor: "bg-red-50"
  },
  {
    name: "Neonatal Intensive Care Unit (NICU)",
    icon: Baby,
    description: "Specialized care for newborns and premature infants with advanced neonatal technology",
    detailedDescription: "State-of-the-art NICU providing specialized care for premature and critically ill newborns with incubators, warmers, and advanced monitoring systems.",
    features: ["Incubators & Warmers", "Neonatal Ventilators", "Phototherapy Units", "Baby Monitoring", "Parent Counseling"],
    capacity: "15 Beds",
    technology: "Advanced Neonatal Care",
    color: "text-pink-600",
    bgColor: "bg-pink-50"
  },
  {
    name: "Ambulance Service",
    icon: Ambulance,
    description: "24/7 emergency ambulance service with advanced life support and trained paramedics",
    detailedDescription: "Fully equipped ambulances with life support systems, trained paramedics, and GPS tracking for rapid emergency response.",
    features: ["Advanced Life Support", "GPS Tracking", "Trained Paramedics", "24/7 Availability", "Mobile ICU"],
    capacity: "10 Ambulances",
    technology: "GPS-Enabled Fleet",
    color: "text-orange-600",
    bgColor: "bg-orange-50"
  },
  {
    name: "Operation Theatre",
    icon: Shield,
    description: "Modern operation theaters with advanced surgical equipment and sterile environments",
    detailedDescription: "State-of-the-art operation theaters with laminar airflow, advanced surgical equipment, and dedicated surgical teams for various specialties.",
    features: ["Laminar Airflow", "Advanced Surgical Lights", "Anesthesia Workstations", "Surgical Microscopes", "Minimally Invasive Equipment"],
    capacity: "8 OTs",
    technology: "Advanced Surgical Equipment",
    color: "text-blue-600",
    bgColor: "bg-blue-50"
  },
  {
    name: "Pharmacy",
    icon: Pill,
    description: "24/7 in-house pharmacy with comprehensive medication inventory and expert pharmacists",
    detailedDescription: "Well-stocked pharmacy with all essential medicines, life-saving drugs, and experienced pharmacists for medication counseling.",
    features: ["24/7 Service", "Medication Counseling", "Drug Information", "Emergency Medicines", "Quality Assurance"],
    capacity: "2 Pharmacy Counters",
    technology: "Automated Inventory Management",
    color: "text-green-600",
    bgColor: "bg-green-50"
  },
  {
    name: "Laboratory",
    icon: Microscope,
    description: "Advanced diagnostic laboratory with automated analyzers and comprehensive testing services",
    detailedDescription: "Fully automated laboratory with advanced analyzers for biochemistry, hematology, microbiology, and histopathology tests.",
    features: ["Biochemistry Analyzer", "Hematology Analyzer", "Microbiology Lab", "Histopathology", "24/7 Emergency Testing"],
    capacity: "500+ Tests/Day",
    technology: "Fully Automated Analyzers",
    color: "text-purple-600",
    bgColor: "bg-purple-50"
  },
  {
    name: "Radiology (X-ray, MRI, CT Scan)",
    icon: Shield,
    description: "Advanced imaging services including X-ray, MRI, CT scan, and ultrasound with expert radiologists",
    detailedDescription: "Comprehensive radiology department with advanced imaging equipment and experienced radiologists for accurate diagnosis.",
    features: ["Digital X-Ray", "1.5T MRI", "64-Slice CT Scan", "Ultrasound", "Interventional Radiology"],
    capacity: "100+ Scans/Day",
    technology: "Digital Imaging Systems",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50"
  },
  {
    name: "Cath Lab",
    icon: Heart,
    description: "Advanced cardiac catheterization lab for interventional cardiology procedures",
    detailedDescription: "State-of-the-art catheterization laboratory equipped for angiography, angioplasty, and other interventional cardiac procedures.",
    features: ["Digital Angiography", "IVUS & OCT", "Pacemaker Implantation", "Angioplasty", "Structural Heart Disease"],
    capacity: "2 Cath Labs",
    technology: "Advanced Cardiac Imaging",
    color: "text-red-600",
    bgColor: "bg-red-50"
  }
];

export default function FacilitiesPage() {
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
              Our Facilities
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-blue-100">
              State-of-the-art medical facilities and advanced technology to provide the best healthcare services
            </p>
          </motion.div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group cursor-pointer">
                  <CardHeader className="text-center pb-4">
                    <div className={`w-20 h-20 ${facility.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <facility.icon className={`h-10 w-10 ${facility.color}`} />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {facility.name}
                    </CardTitle>
                    <CardDescription className="text-gray-600 mt-2">
                      {facility.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Capacity & Technology */}
                    <div className="flex justify-around text-center border-t border-b border-gray-100 py-3">
                      <div>
                        <div className="text-lg font-bold text-gray-900">{facility.capacity}</div>
                        <div className="text-xs text-gray-500">Capacity</div>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-blue-600">{facility.technology}</div>
                        <div className="text-xs text-gray-500">Technology</div>
                      </div>
                    </div>

                    {/* Key Features */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Features:</h4>
                      <div className="space-y-1">
                        {facility.features.slice(0, 3).map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-2">
                            <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0" />
                            <span className="text-xs text-gray-600">{feature}</span>
                          </div>
                        ))}
                        {facility.features.length > 3 && (
                          <div className="text-xs text-blue-600 font-medium">
                            +{facility.features.length - 3} more features
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Button */}
                    <Button variant="outline" size="sm" className="w-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      Learn More
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Facility Detail */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Facility
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Advanced Intensive Care Unit - Critical Care Excellence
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
                    <Activity className="h-12 w-12 mr-4" />
                    <div>
                      <h3 className="text-2xl font-bold">Intensive Care Unit</h3>
                      <p className="text-red-100">Critical Care Excellence</p>
                    </div>
                  </div>
                  <p className="text-red-50 mb-6 leading-relaxed">
                    Our ICU provides comprehensive critical care services with advanced monitoring systems, 
                    life support equipment, and a dedicated team of intensivists and critical care nurses 
                    available 24/7 to handle the most complex medical cases.
                  </p>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white bg-opacity-20 rounded-lg p-3">
                      <div className="text-2xl font-bold">30</div>
                      <div className="text-sm text-red-100">Critical Care Beds</div>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-lg p-3">
                      <div className="text-2xl font-bold">24/7</div>
                      <div className="text-sm text-red-100">Specialist Care</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <Badge className="bg-yellow-400 text-yellow-900">Level III ICU</Badge>
                    <Badge className="bg-green-400 text-green-900">ISO Certified</Badge>
                  </div>
                  <Button size="lg" className="bg-white text-red-600 hover:bg-red-50">
                    Take Virtual Tour
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
                
                <div className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Advanced Equipment</h4>
                  <div className="space-y-3">
                    {facilities[0].features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-red-50 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Users className="h-5 w-5 text-red-600 mr-2" />
                      <h5 className="font-semibold text-gray-900">Expert Critical Care Team</h5>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Our ICU is staffed by board-certified intensivists, critical care nurses, 
                      respiratory therapists, and support staff trained in advanced life support.
                    </p>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <span>8 Intensivists</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <span>24 Critical Care Nurses</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <span>6 Respiratory Therapists</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <span>12 Support Staff</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Clock className="h-5 w-5 text-blue-600 mr-2" />
                      <h5 className="font-semibold text-gray-900">Emergency Response</h5>
                    </div>
                    <p className="text-sm text-gray-600">
                      Rapid response team available within 2 minutes for any critical situation 
                      with immediate access to emergency medications and equipment.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Technology Highlights */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Advanced Technology
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Cutting-edge medical technology for accurate diagnosis and effective treatment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Microscope className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Digital Diagnostics</h3>
              <p className="text-sm text-gray-600">
                Advanced digital imaging and laboratory equipment for precise diagnosis
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Assisted Treatment</h3>
              <p className="text-sm text-gray-600">
                Artificial intelligence for enhanced treatment planning and monitoring
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Robotic Surgery</h3>
              <p className="text-sm text-gray-600">
                Minimally invasive robotic surgical systems for precision procedures
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Telemedicine</h3>
              <p className="text-sm text-gray-600">
                Remote consultation and monitoring for continuous patient care
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Emergency Services Available 24/7
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Our emergency department and ICU are always ready with specialist doctors and advanced equipment
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                <Phone className="mr-2 h-5 w-5" />
                Emergency: +91-9876543210
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <Ambulance className="mr-2 h-5 w-5" />
                Request Ambulance
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
