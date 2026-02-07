"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { 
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
  CheckCircle,
  ArrowRight
} from "lucide-react";

const departments = [
  { value: "cardiology", label: "Cardiology", icon: Heart },
  { value: "neurology", label: "Neurology", icon: Brain },
  { value: "orthopedics", label: "Orthopedics", icon: Bone },
  { value: "pediatrics", label: "Pediatrics", icon: Baby },
  { value: "gynecology", label: "Gynecology", icon: Heart },
  { value: "general-medicine", label: "General Medicine", icon: Stethoscope },
  { value: "ent", label: "ENT", icon: Ear }
];

const doctors: { [key: string]: Array<{ id: number; name: string; specialization: string; experience: string }> } = {
  cardiology: [
    { id: 1, name: "Dr. Rajesh Kumar", specialization: "Cardiologist", experience: "15+ years" },
    { id: 2, name: "Dr. Sarah Johnson", specialization: "Cardiologist", experience: "12+ years" }
  ],
  neurology: [
    { id: 3, name: "Dr. Priya Mehta", specialization: "Neurologist", experience: "10+ years" },
    { id: 4, name: "Dr. Amit Patel", specialization: "Neurologist", experience: "8+ years" }
  ],
  orthopedics: [
    { id: 5, name: "Dr. Michael Chen", specialization: "Orthopedic Surgeon", experience: "18+ years" },
    { id: 6, name: "Dr. Lisa Anderson", specialization: "Orthopedic Surgeon", experience: "14+ years" }
  ],
  pediatrics: [
    { id: 7, name: "Dr. Emily Rodriguez", specialization: "Pediatrician", experience: "10+ years" },
    { id: 8, name: "Dr. James Wilson", specialization: "Pediatrician", experience: "20+ years" }
  ],
  gynecology: [
    { id: 9, name: "Dr. Anita Sharma", specialization: "Gynecologist", experience: "16+ years" },
    { id: 10, name: "Dr. Rachel Green", specialization: "Gynecologist", experience: "12+ years" }
  ],
  "general-medicine": [
    { id: 11, name: "Dr. David Brown", specialization: "General Physician", experience: "16+ years" },
    { id: 12, name: "Dr. Maria Garcia", specialization: "General Physician", experience: "11+ years" }
  ],
  ent: [
    { id: 13, name: "Dr. Robert Taylor", specialization: "ENT Specialist", experience: "14+ years" },
    { id: 14, name: "Dr. Jennifer White", specialization: "ENT Specialist", experience: "9+ years" }
  ]
};

const timeSlots = [
  "10:00 AM – 11:00 AM",
  "11:00 AM – 12:00 PM",
  "12:00 PM – 1:00 PM",
  "2:00 PM – 3:00 PM",
  "3:00 PM – 4:00 PM",
  "4:00 PM – 5:00 PM",
  "5:00 PM – 6:00 PM"
];

export default function AppointmentPage() {
  const [formData, setFormData] = useState({
    patientName: "",
    age: "",
    gender: "",
    phoneNumber: "",
    email: "",
    department: "",
    doctor: "",
    date: "",
    timeSlot: ""
  });

  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [availableDoctors, setAvailableDoctors] = useState<Array<{ id: number; name: string; specialization: string; experience: string }>>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDepartmentChange = (value: string) => {
    setSelectedDepartment(value);
    setAvailableDoctors(doctors[value as keyof typeof doctors] || []);
    setFormData(prev => ({
      ...prev,
      department: value,
      doctor: ""
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName: formData.patientName,
          age: formData.age,
          gender: formData.gender,
          phoneNumber: formData.phoneNumber,
          email: formData.email,
          department: formData.department,
          doctor: formData.doctor,
          date: formData.date,
          timeSlot: formData.timeSlot,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json?.error || "Failed to book appointment");
      }

      // Keep confirmation page behavior (it reads currentAppointment from localStorage)
      localStorage.setItem("currentAppointment", JSON.stringify({
        ...json.data,
        _id: String(json.data._id),
      }));

      window.location.href = "/appointment-confirmation";
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = () => {
    return formData.patientName && 
           formData.age && 
           formData.gender && 
           formData.phoneNumber && 
           formData.department && 
           formData.doctor && 
           formData.date && 
           formData.timeSlot;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Book an Appointment
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-blue-100">
              Schedule your visit with our doctors easily.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl md:text-3xl font-bold text-gray-900">
                  Appointment Details
                </CardTitle>
                <p className="text-gray-600 mt-2">
                  Fill in your information to book an appointment
                </p>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Patient Details Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <User className="h-5 w-5 mr-2 text-blue-600" />
                      Patient Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="patientName">Patient Name *</Label>
                        <Input
                          id="patientName"
                          value={formData.patientName}
                          onChange={(e) => handleInputChange("patientName", e.target.value)}
                          placeholder="Enter patient name"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="age">Age *</Label>
                        <Input
                          id="age"
                          type="number"
                          value={formData.age}
                          onChange={(e) => handleInputChange("age", e.target.value)}
                          placeholder="Enter age"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="gender">Gender *</Label>
                        <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="phoneNumber">Phone Number *</Label>
                        <Input
                          id="phoneNumber"
                          type="tel"
                          value={formData.phoneNumber}
                          onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                          placeholder="Enter phone number"
                          required
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="email">Email (Optional)</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="Enter email address"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Appointment Details Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                      Appointment Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="department">Select Department *</Label>
                        <Select value={formData.department} onValueChange={handleDepartmentChange}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select department" />
                          </SelectTrigger>
                          <SelectContent>
                            {departments.map((dept) => (
                              <SelectItem key={dept.value} value={dept.value}>
                                <div className="flex items-center">
                                  <dept.icon className="h-4 w-4 mr-2" />
                                  {dept.label}
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="doctor">Select Doctor *</Label>
                        <Select value={formData.doctor} onValueChange={(value) => handleInputChange("doctor", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select doctor" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableDoctors.map((doctor) => (
                              <SelectItem key={doctor.id} value={doctor.id.toString()}>
                                <div>
                                  <div className="font-medium">{doctor.name}</div>
                                  <div className="text-sm text-gray-500">{doctor.specialization} • {doctor.experience}</div>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="date">Select Date *</Label>
                        <Input
                          id="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => handleInputChange("date", e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="timeSlot">Select Time Slot *</Label>
                        <Select value={formData.timeSlot} onValueChange={(value) => handleInputChange("timeSlot", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select time slot" />
                          </SelectTrigger>
                          <SelectContent>
                            {timeSlots.map((slot) => (
                              <SelectItem key={slot} value={slot}>
                                <div className="flex items-center">
                                  <Clock className="h-4 w-4 mr-2" />
                                  {slot}
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Selected Appointment Summary */}
                  {isFormValid() && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-blue-50 border border-blue-200 rounded-lg p-4"
                    >
                      <h4 className="font-semibold text-blue-900 mb-2">Appointment Summary</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        <div><strong>Patient:</strong> {formData.patientName}</div>
                        <div><strong>Phone:</strong> {formData.phoneNumber}</div>
                        <div><strong>Department:</strong> {departments.find(d => d.value === formData.department)?.label}</div>
                        <div><strong>Doctor:</strong> {availableDoctors.find(d => d.id.toString() === formData.doctor)?.name}</div>
                        <div><strong>Date:</strong> {formData.date}</div>
                        <div><strong>Time:</strong> {formData.timeSlot}</div>
                      </div>
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <div className="text-center">
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="bg-blue-600 hover:bg-blue-700 px-8"
                      disabled={!isFormValid() || isSubmitting}
                    >
                      Book Appointment
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    {submitError && (
                      <p className="text-sm text-red-600 mt-3">
                        {submitError}
                      </p>
                    )}
                    <p className="text-sm text-gray-500 mt-2">
                      You will receive a confirmation after booking
                    </p>
                  </div>
                </form>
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
              Important Information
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
                  <Clock className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Arrive Early
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Please arrive 10 minutes before your scheduled time for registration.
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
                  <Phone className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Contact Us
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Call +91-9876543210 for any changes or emergencies.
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
                  <CheckCircle className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Confirmation
                  </h3>
                  <p className="text-gray-600 text-sm">
                    You will receive a confirmation message with your appointment details.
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
