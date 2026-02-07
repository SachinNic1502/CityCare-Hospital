"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LayoutDashboard,
  Calendar,
  Clock,
  RefreshCw,
  Search,
  CheckCircle,
  AlertCircle,
  XCircle,
  LogOut,
  User,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Download,
  Home,
  Settings,
  Users,
  Activity,
  Stethoscope,
  Menu,
  X,
} from "lucide-react";

type Appointment = {
  _id: string;
  patientName: string;
  age: string;
  gender: string;
  phoneNumber: string;
  email?: string;
  department: string;
  doctor: string;
  date: string;
  timeSlot: string;
  status: "Confirmed" | "Pending" | "Cancelled";
  createdAt?: string;
};

type User = {
  _id: string;
  email: string;
  name: string;
  role: string;
};

const ITEMS_PER_PAGE = 10;

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard", active: true },
  { icon: Calendar, label: "Appointments", href: "/admin/dashboard", active: false },
  { icon: Users, label: "Patients", href: "#", active: false },
  { icon: Stethoscope, label: "Doctors", href: "#", active: false },
  { icon: Activity, label: "Analytics", href: "#", active: false },
  { icon: Settings, label: "Settings", href: "#", active: false },
];

export default function AdminDashboardPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"All" | Appointment["status"]>("All");
  const [date, setDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    const session = localStorage.getItem("adminSession");
    if (!session) {
      window.location.href = "/login";
      return;
    }
    try {
      const parsed = JSON.parse(session);
      setUser(parsed);
      setAuthChecking(false);
    } catch {
      localStorage.removeItem("adminSession");
      window.location.href = "/login";
    }
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    localStorage.removeItem("adminSession");
    window.location.href = "/login";
  };

  const fetchAppointments = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (status !== "All") params.set("status", status);
      if (date) params.set("date", date);
      const res = await fetch(`/api/appointments?${params.toString()}`, { cache: "no-store" });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || "Failed to load");
      const data = (json.data || []).map((a: any) => ({ ...a, _id: String(a._id) }));
      setAppointments(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAppointments(); }, [status, date]);

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    if (!s) return appointments;
    return appointments.filter((a) =>
      [a.patientName, a.doctor, a.department, a.phoneNumber, a.status]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(s))
    );
  }, [appointments, search]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, currentPage]);

  const todayISO = new Date().toISOString().split("T")[0];

  const stats = useMemo(() => {
    const total = appointments.length;
    const confirmed = appointments.filter((a) => a.status === "Confirmed").length;
    const pending = appointments.filter((a) => a.status === "Pending").length;
    const cancelled = appointments.filter((a) => a.status === "Cancelled").length;
    const today = appointments.filter((a) => a.date === todayISO).length;
    return { total, confirmed, pending, cancelled, today };
  }, [appointments, todayISO]);

  const statusBadge = (s: Appointment["status"]) => {
    if (s === "Confirmed") return "bg-green-100 text-green-800 border-green-200";
    if (s === "Pending") return "bg-yellow-100 text-yellow-800 border-yellow-200";
    return "bg-red-100 text-red-800 border-red-200";
  };

  const statusIcon = (s: Appointment["status"]) => {
    if (s === "Confirmed") return <CheckCircle className="h-4 w-4" />;
    if (s === "Pending") return <AlertCircle className="h-4 w-4" />;
    return <XCircle className="h-4 w-4" />;
  };

  const updateStatus = async (id: string, newStatus: Appointment["status"]) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error);
      setAppointments((prev) => prev.map((a) => (a._id === id ? { ...a, status: newStatus } : a)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Update failed");
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteAppointment = async (id: string) => {
    if (!confirm("Are you sure you want to delete this appointment?")) return;
    try {
      const res = await fetch(`/api/appointments/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error);
      setAppointments((prev) => prev.filter((a) => a._id !== id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    }
  };

  const exportCSV = () => {
    const headers = ["Patient Name", "Age", "Gender", "Phone", "Email", "Department", "Doctor", "Date", "Time", "Status"];
    const rows = filtered.map((a) => [a.patientName, a.age, a.gender, a.phoneNumber, a.email || "", a.department, a.doctor, a.date, a.timeSlot, a.status]);
    const csv = [headers.join(","), ...rows.map((r) => r.map((v) => `"${v}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `appointments-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white shadow-2xl lg:shadow-none transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg">CityCare</h1>
                <p className="text-xs text-slate-400">Admin Panel</p>
              </div>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {sidebarItems.map((item) => (
              <a key={item.label} href={item.href} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${item.active ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}>
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </a>
            ))}
          </nav>
          <div className="p-4 border-t border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center">
                <User className="w-5 h-5 text-slate-300" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{user?.name || user?.email}</p>
                <p className="text-xs text-slate-400">{user?.role}</p>
              </div>
            </div>
            <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </aside>
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
          <div className="flex items-center justify-between px-4 lg:px-8 py-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
                <p className="text-sm text-slate-500">Welcome back, {user?.name || user?.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="hidden sm:flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                System Online
              </Badge>
              <Button variant="outline" size="sm" onClick={fetchAppointments}>
                <RefreshCw className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Refresh</span>
              </Button>
              <a href="/" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="sm">
                  <Home className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">View Site</span>
                </Button>
              </a>
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <Card className="border-0 shadow-lg shadow-slate-200/50">
              <CardContent className="p-5">
                <div className="text-sm text-slate-500 mb-1">Total</div>
                <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg shadow-blue-500/10 bg-gradient-to-br from-blue-50 to-white">
              <CardContent className="p-5">
                <div className="text-sm text-blue-600 mb-1">Today</div>
                <div className="text-3xl font-bold text-blue-700">{stats.today}</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg shadow-green-500/10 bg-gradient-to-br from-green-50 to-white">
              <CardContent className="p-5">
                <div className="text-sm text-green-600 mb-1">Confirmed</div>
                <div className="text-3xl font-bold text-green-700">{stats.confirmed}</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg shadow-yellow-500/10 bg-gradient-to-br from-yellow-50 to-white">
              <CardContent className="p-5">
                <div className="text-sm text-yellow-600 mb-1">Pending</div>
                <div className="text-3xl font-bold text-yellow-700">{stats.pending}</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg shadow-red-500/10 bg-gradient-to-br from-red-50 to-white col-span-2 sm:col-span-1">
              <CardContent className="p-5">
                <div className="text-sm text-red-600 mb-1">Cancelled</div>
                <div className="text-3xl font-bold text-red-700">{stats.cancelled}</div>
              </CardContent>
            </Card>
          </div>
          <Card className="border-0 shadow-xl shadow-slate-200/50">
            <CardHeader className="border-b border-slate-100">
              <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
                <div>
                  <CardTitle className="text-xl font-bold text-slate-900">Appointments ({filtered.length})</CardTitle>
                  <p className="text-sm text-slate-500 mt-1">Manage and track all patient appointments</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="pl-10 w-full sm:w-72" />
                  </div>
                  <select value={status} onChange={(e) => setStatus(e.target.value as any)} className="h-10 px-3 border border-slate-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="All">All status</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Pending">Pending</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                  <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-40" />
                  <Button variant="outline" onClick={exportCSV} className="shrink-0">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {error && <div className="m-6 p-4 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm">{error}</div>}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Patient</th>
                      <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Department</th>
                      <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Doctor</th>
                      <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Date & Time</th>
                      <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Status</th>
                      <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paginated.map((a) => (
                      <tr key={a._id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4 px-6">
                          <div className="font-medium text-slate-900">{a.patientName}</div>
                          <div className="text-sm text-slate-500">{a.phoneNumber}</div>
                        </td>
                        <td className="py-4 px-6">
                          <Badge variant="outline" className="font-medium">{a.department}</Badge>
                        </td>
                        <td className="py-4 px-6 text-slate-700">{a.doctor}</td>
                        <td className="py-4 px-6">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center text-slate-700 text-sm">
                              <Calendar className="h-4 w-4 mr-2 text-slate-400" />
                              {a.date}
                            </div>
                            <div className="flex items-center text-slate-500 text-sm">
                              <Clock className="h-4 w-4 mr-2 text-slate-400" />
                              {a.timeSlot}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <Select value={a.status} onValueChange={(v) => updateStatus(a._id, v as Appointment["status"])} disabled={updatingId === a._id}>
                            <SelectTrigger className={`w-36 ${statusBadge(a.status as Appointment["status"])}`}>
                              <div className="flex items-center gap-2">
                                {statusIcon(a.status as Appointment["status"])}
                                <SelectValue />
                              </div>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Confirmed">Confirmed</SelectItem>
                              <SelectItem value="Pending">Pending</SelectItem>
                              <SelectItem value="Cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="py-4 px-6">
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => deleteAppointment(a._id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {loading && <div className="py-12 text-center text-slate-500"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-3"></div><p className="text-sm">Loading...</p></div>}
              {!loading && paginated.length === 0 && (
                <div className="py-12 text-center text-slate-500">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                    <Calendar className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="font-medium">No appointments found</p>
                </div>
              )}
              {totalPages > 1 && (
                <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100">
                  <div className="text-sm text-slate-500">Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}</div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}>
                      <ChevronLeft className="h-4 w-4 mr-1" />Previous
                    </Button>
                    <span className="text-sm text-slate-600 px-3 py-1 bg-slate-100 rounded-md">{currentPage} / {totalPages}</span>
                    <Button variant="outline" size="sm" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
                      Next<ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          <footer className="mt-8 py-6 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
              <p>2024 CityCare Hospital. Admin Panel.</p>
              <div className="flex items-center gap-4">
                <a href="#" className="hover:text-slate-700">Help</a>
                <a href="#" className="hover:text-slate-700">Privacy</a>
                <a href="#" className="hover:text-slate-700">Terms</a>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
