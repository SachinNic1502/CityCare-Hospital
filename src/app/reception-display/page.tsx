"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { 
  Calendar,
  Clock,
  User,
  Phone,
  Filter,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Search,
  Download,
  Eye,
  Heart,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Eye as EyeIcon,
  Ear,
  Shield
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

// Sample appointments data (in real app, this would come from backend)
const sampleAppointments = [
  {
    id: 1,
    patientName: "Rahul Sharma",
    doctor: "Dr. Rajesh Kumar",
    department: "cardiology",
    date: "2024-02-07",
    time: "10:00 AM – 11:00 AM",
    status: "Confirmed",
    phone: "+91-9876543210",
    age: 45,
    gender: "Male"
  },
  {
    id: 2,
    patientName: "Priya Patel",
    doctor: "Dr. Priya Mehta",
    department: "neurology",
    date: "2024-02-07",
    time: "11:00 AM – 12:00 PM",
    status: "Confirmed",
    phone: "+91-9876543211",
    age: 32,
    gender: "Female"
  },
  {
    id: 3,
    patientName: "Amit Kumar",
    doctor: "Dr. Michael Chen",
    department: "orthopedics",
    date: "2024-02-07",
    time: "2:00 PM – 3:00 PM",
    status: "Pending",
    phone: "+91-9876543212",
    age: 28,
    gender: "Male"
  },
  {
    id: 4,
    patientName: "Sunita Reddy",
    doctor: "Dr. Emily Rodriguez",
    department: "pediatrics",
    date: "2024-02-07",
    time: "3:00 PM – 4:00 PM",
    status: "Confirmed",
    phone: "+91-9876543213",
    age: 35,
    gender: "Female"
  },
  {
    id: 5,
    patientName: "Rohit Gupta",
    doctor: "Dr. Anita Sharma",
    department: "gynecology",
    date: "2024-02-07",
    time: "4:00 PM – 5:00 PM",
    status: "Confirmed",
    phone: "+91-9876543214",
    age: 38,
    gender: "Male"
  },
  {
    id: 6,
    patientName: "Anjali Singh",
    doctor: "Dr. David Brown",
    department: "general-medicine",
    date: "2024-02-08",
    time: "9:00 AM – 10:00 AM",
    status: "Confirmed",
    phone: "+91-9876543215",
    age: 42,
    gender: "Female"
  },
  {
    id: 7,
    patientName: "Vikram Malhotra",
    doctor: "Dr. Robert Taylor",
    department: "ent",
    date: "2024-02-08",
    time: "10:00 AM – 11:00 AM",
    status: "Pending",
    phone: "+91-9876543216",
    age: 29,
    gender: "Male"
  }
];

export default function ReceptionDisplayPage() {
  const [appointments, setAppointments] = useState(sampleAppointments);
  const [filteredAppointments, setFilteredAppointments] = useState(sampleAppointments);
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterDate, setFilterDate] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Load appointments from localStorage if available
    const storedAppointments = localStorage.getItem('appointments');
    if (storedAppointments) {
      const parsedAppointments = JSON.parse(storedAppointments);
      const combinedAppointments = [...parsedAppointments, ...sampleAppointments];
      setAppointments(combinedAppointments);
      setFilteredAppointments(combinedAppointments);
    }
  }, []);

  useEffect(() => {
    let filtered = appointments;

    // Filter by status
    if (filterStatus !== "All") {
      filtered = filtered.filter(apt => apt.status === filterStatus);
    }

    // Filter by date
    if (filterDate) {
      filtered = filtered.filter(apt => apt.date === filterDate);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(apt => 
        apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.department.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort by date and time
    filtered.sort((a, b) => {
      const dateCompare = a.date.localeCompare(b.date);
      if (dateCompare !== 0) return dateCompare;
      return a.time.localeCompare(b.time);
    });

    setFilteredAppointments(filtered);
  }, [appointments, filterStatus, filterDate, searchTerm]);

  const handleRefresh = () => {
    // In real app, this would fetch fresh data from backend
    const storedAppointments = localStorage.getItem('appointments');
    if (storedAppointments) {
      const parsedAppointments = JSON.parse(storedAppointments);
      const combinedAppointments = [...parsedAppointments, ...sampleAppointments];
      setAppointments(combinedAppointments);
    }
  };

  const handleDownload = () => {
    const csvContent = [
      ["Patient Name", "Doctor", "Department", "Date", "Time", "Status", "Phone"],
      ...filteredAppointments.map(apt => [
        apt.patientName,
        apt.doctor,
        departmentLabels[apt.department] || apt.department,
        apt.date,
        apt.time,
        apt.status,
        apt.phone
      ])
    ].map(row => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `appointments-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-800 border-green-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Confirmed":
        return <CheckCircle className="h-4 w-4" />;
      case "Pending":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const today = currentDateTime.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const currentTime = currentDateTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Header */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Appointments List (Reception Display)
              </h1>
              <p className="text-purple-100">
                Internal use - Manage and track all patient appointments
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-purple-100 mb-1">{today}</div>
              <div className="text-2xl font-mono font-bold">{currentTime}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Controls */}
      <section className="py-6 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patients, doctors, departments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 w-full sm:w-80"
                />
              </div>

              {/* Status Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="All">All Status</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              {/* Date Filter */}
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button onClick={handleRefresh} variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button onClick={handleDownload} variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Appointments Table */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-bold text-gray-900">
                  Appointments ({filteredAppointments.length})
                </CardTitle>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Confirmed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Pending</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Cancelled</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Patient Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Doctor</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Department</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Date</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Time</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Phone</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAppointments.map((appointment, index) => {
                      const DepartmentIcon = departmentIcons[appointment.department] || Shield;
                      return (
                        <motion.tr
                          key={appointment.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                        >
                          <td className="py-4 px-4">
                            <div>
                              <div className="font-medium text-gray-900">{appointment.patientName}</div>
                              <div className="text-sm text-gray-500">
                                {appointment.age} years, {appointment.gender}
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="font-medium text-gray-900">{appointment.doctor}</div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center">
                              <DepartmentIcon className="h-4 w-4 mr-2 text-purple-600" />
                              <span className="text-gray-900">
                                {departmentLabels[appointment.department] || appointment.department}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="text-gray-900">{appointment.date}</div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-2 text-gray-400" />
                              <span className="text-gray-900">{appointment.time}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <Badge className={`${getStatusColor(appointment.status)} flex items-center gap-1 w-fit`}>
                              {getStatusIcon(appointment.status)}
                              {appointment.status}
                            </Badge>
                          </td>
                          <td className="py-4 px-4">
                            <div className="text-gray-900">{appointment.phone}</div>
                          </td>
                          <td className="py-4 px-4">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {filteredAppointments.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    No appointments found
                  </h3>
                  <p className="text-gray-600">
                    Try adjusting your filters or search terms
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {appointments.length}
                </div>
                <div className="text-gray-600">Total Appointments</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {appointments.filter(apt => apt.status === "Confirmed").length}
                </div>
                <div className="text-gray-600">Confirmed</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-yellow-600 mb-2">
                  {appointments.filter(apt => apt.status === "Pending").length}
                </div>
                <div className="text-gray-600">Pending</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {appointments.filter(apt => apt.date === new Date().toISOString().split('T')[0]).length}
                </div>
                <div className="text-gray-600">Today</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
