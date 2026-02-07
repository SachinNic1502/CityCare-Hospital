"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertCircle, User, Lock, Database } from "lucide-react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

export default function SeedAdminPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSeed = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/seed", { method: "POST" });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to seed admin");
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const checkStatus = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/seed", { method: "GET" });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <section className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Database className="h-16 w-16 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Database Setup</h1>
            <p className="text-xl text-indigo-100">Seed the default admin user</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Seed Admin User
                </CardTitle>
                <p className="text-gray-600 mt-2">
                  Create the default administrator account
                </p>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Default Credentials Display */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Default Credentials</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2 text-blue-600" />
                      <span className="text-gray-700">Email: </span>
                      <span className="ml-2 font-mono bg-white px-2 py-1 rounded">admin@citycare.com</span>
                    </div>
                    <div className="flex items-center">
                      <Lock className="h-4 w-4 mr-2 text-blue-600" />
                      <span className="text-gray-700">Password: </span>
                      <span className="ml-2 font-mono bg-white px-2 py-1 rounded">admin123</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button
                    onClick={handleSeed}
                    disabled={loading}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700"
                  >
                    {loading ? "Seeding..." : "Seed Admin"}
                  </Button>
                  <Button
                    onClick={checkStatus}
                    disabled={loading}
                    variant="outline"
                    className="flex-1"
                  >
                    Check Status
                  </Button>
                </div>

                {/* Result Display */}
                {result && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-lg p-4 ${
                      result.success
                        ? "bg-green-50 border border-green-200"
                        : "bg-yellow-50 border border-yellow-200"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {result.success ? (
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      )}
                      <div>
                        <p
                          className={`font-medium ${
                            result.success ? "text-green-900" : "text-yellow-900"
                          }`}
                        >
                          {result.message}
                        </p>
                        {result.admin && (
                          <div className="mt-2 text-sm text-gray-600">
                            <p>
                              <strong>Name:</strong> {result.admin.name}
                            </p>
                            <p>
                              <strong>Email:</strong> {result.admin.email}
                            </p>
                            <p>
                              <strong>Role:</strong> {result.admin.role}
                            </p>
                          </div>
                        )}
                        {result.credentials && (
                          <div className="mt-3 p-2 bg-white rounded border">
                            <p className="text-xs text-gray-500 mb-1">Credentials:</p>
                            <p className="font-mono text-sm">
                              {result.credentials.email} / {result.credentials.password}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Error Display */}
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-red-900">Error</p>
                        <p className="text-sm text-red-700 mt-1">{error}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation */}
                <div className="pt-4 border-t">
                  <div className="flex gap-3">
                    <Button asChild variant="outline" className="flex-1">
                      <a href="/login">Go to Login</a>
                    </Button>
                    <Button asChild variant="outline" className="flex-1">
                      <a href="/admin/dashboard">Dashboard</a>
                    </Button>
                  </div>
                </div>

                {/* Note */}
                <p className="text-xs text-gray-500 text-center">
                  Note: Make sure MongoDB is connected via MONGODB_URI in .env.local
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
