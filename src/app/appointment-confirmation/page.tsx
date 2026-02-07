"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { 
  CheckCircle,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  Heart,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Eye,
  Ear,
  Shield,
  Home,
  ArrowLeft,
  Download,
  Share2
} from "lucide-react";

const departmentIcons: { [key: string]: any } = {
  cardiology: Heart,
  neurology: Brain,
  orthopedics: Bone,
  pediatrics: Baby,
  gynecology: Heart,
  "general-medicine": Stethoscope,
  ent: Ear
};

const departmentLabels: { [key: string]: string } = {
  cardiology: "Cardiology",
  neurology: "Neurology",
  orthopedics: "Orthopedics",
  pediatrics: "Pediatrics",
  gynecology: "Gynecology",
  "general-medicine": "General Medicine",
  ent: "ENT"
};

export default function AppointmentConfirmationPage() {
  const [appointmentData, setAppointmentData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get appointment data from localStorage
    const storedAppointment = localStorage.getItem('currentAppointment');
    if (storedAppointment) {
      setAppointmentData(JSON.parse(storedAppointment));
    }
    setLoading(false);
  }, []);

  const handleDownload = () => {
    if (!appointmentData) return;
    
    const appointmentText = `
APPOINTMENT CONFIRMATION
========================

Patient Details:
----------------
Name: ${appointmentData.patientName}
Age: ${appointmentData.age}
Gender: ${appointmentData.gender}
Phone: ${appointmentData.phoneNumber}
Email: ${appointmentData.email || 'Not provided'}

Appointment Details:
-------------------
Department: ${departmentLabels[appointmentData.department] || appointmentData.department}
Doctor: ${appointmentData.doctor}
Date: ${appointmentData.date}
Time: ${appointmentData.timeSlot}
Status: ${appointmentData.status}

Important Information:
---------------------
- Please arrive 10 minutes before your scheduled time
- Bring your ID and any previous medical records
- Call +91-9876543210 for any changes or emergencies

Thank you for choosing CityCare Hospital!
    `.trim();

    const blob = new Blob([appointmentText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `appointment-${appointmentData.patientName.replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    if (!appointmentData) return;
    
    const shareText = `Appointment Confirmed! 🏥\n\nPatient: ${appointmentData.patientName}\nDepartment: ${departmentLabels[appointmentData.department] || appointmentData.department}\nDate: ${appointmentData.date}\nTime: ${appointmentData.timeSlot}\n\nCityCare Hospital - Your Health, Our Priority`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Appointment Confirmed - CityCare Hospital',
          text: shareText
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(shareText);
      alert('Appointment details copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading appointment details...</p>
        </div>
      </div>
    );
  }

  if (!appointmentData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <Card className="max-w-md w-full mx-4">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                No Appointment Found
              </h2>
              <p className="text-gray-600 mb-6">
                Please book an appointment first.
              </p>
              <Button asChild className="w-full">
                <a href="/appointment">
                  Book Appointment
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const DepartmentIcon = departmentIcons[appointmentData.department] || Heart;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Success Header */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Appointment Confirmed!
            </h1>
            <p className="text-xl md:text-2xl text-green-100">
              Your appointment has been successfully booked
            </p>
          </motion.div>
        </div>
      </section>

      {/* Appointment Details */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Appointment Details</h2>
                    <p className="text-blue-100">Please save this information for your records</p>
                  </div>
                  <Badge className="bg-green-500 text-white text-lg px-4 py-2">
                    {appointmentData.status}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Patient Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <User className="h-5 w-5 mr-2 text-blue-600" />
                      Patient Details
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Name:</span>
                        <span className="font-medium">{appointmentData.patientName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Age:</span>
                        <span className="font-medium">{appointmentData.age} years</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Gender:</span>
                        <span className="font-medium capitalize">{appointmentData.gender}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Phone:</span>
                        <span className="font-medium">{appointmentData.phoneNumber}</span>
                      </div>
                      {appointmentData.email && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Email:</span>
                          <span className="font-medium">{appointmentData.email}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Appointment Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                      Appointment Details
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Department:</span>
                        <div className="flex items-center">
                          <DepartmentIcon className="h-4 w-4 mr-2 text-blue-600" />
                          <span className="font-medium">
                            {departmentLabels[appointmentData.department] || appointmentData.department}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Doctor:</span>
                        <span className="font-medium">{appointmentData.doctor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-medium">{appointmentData.date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Time:</span>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-2 text-blue-600" />
                          <span className="font-medium">{appointmentData.timeSlot}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Important Instructions */}
                <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h4 className="font-semibold text-yellow-900 mb-2">
                    ⏰ Important Instructions
                  </h4>
                  <ul className="text-sm text-yellow-800 space-y-1">
                    <li>• Please arrive 10 minutes before your scheduled time</li>
                    <li>• Bring your ID and any previous medical records</li>
                    <li>• Call +91-9876543210 for any changes or emergencies</li>
                    <li>• Please inform us if you need to reschedule</li>
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Button asChild className="flex-1">
                    <a href="/">
                      <Home className="mr-2 h-4 w-4" />
                      Back to Home
                    </a>
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleDownload}
                    className="flex-1"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download Details
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleShare}
                    className="flex-1"
                  >
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What's Next?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card>
                <CardContent className="p-6 text-center">
                  <Phone className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Confirmation Call
                  </h3>
                  <p className="text-gray-600 text-sm">
                    You will receive a confirmation call on your registered phone number.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card>
                <CardContent className="p-6 text-center">
                  <Mail className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Email Reminder
                  </h3>
                  <p className="text-gray-600 text-sm">
                    An email reminder will be sent 24 hours before your appointment.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card>
                <CardContent className="p-6 text-center">
                  <Calendar className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Be Prepared
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Bring your medical records and arrive 10 minutes early.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
