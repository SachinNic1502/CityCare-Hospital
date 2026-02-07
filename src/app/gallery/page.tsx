"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { 
  Building,
  Users,
  Bed,
  Shield,
  Activity,
  Heart,
  Microscope,
  Eye,
  Maximize2,
  Download,
  Share2,
  ChevronLeft,
  ChevronRight,
  X
} from "lucide-react";

const galleryCategories = [
  "All",
  "Hospital Building",
  "Reception",
  "Wards",
  "ICU",
  "Operation Theatre",
  "Waiting Area",
  "Laboratory",
  "Pharmacy"
];

const galleryImages = [
  {
    id: 1,
    category: "Hospital Building",
    title: "Main Hospital Building",
    description: "Modern healthcare facility with advanced infrastructure",
    icon: Building,
    color: "text-blue-600"
  },
  {
    id: 2,
    category: "Hospital Building", 
    title: "Hospital Front View",
    description: "Beautiful architecture with patient-friendly design",
    icon: Building,
    color: "text-blue-600"
  },
  {
    id: 3,
    category: "Reception",
    title: "Main Reception Area",
    description: "Spacious and welcoming reception with 24/7 assistance",
    icon: Users,
    color: "text-green-600"
  },
  {
    id: 4,
    category: "Reception",
    title: "Patient Registration Counter",
    description: "Efficient registration process for quick patient admission",
    icon: Users,
    color: "text-green-600"
  },
  {
    id: 5,
    category: "Wards",
    title: "General Ward",
    description: "Comfortable and hygienic patient wards with modern amenities",
    icon: Bed,
    color: "text-purple-600"
  },
  {
    id: 6,
    category: "Wards",
    title: "Private Room",
    description: "Luxurious private rooms with personalized care facilities",
    icon: Bed,
    color: "text-purple-600"
  },
  {
    id: 7,
    category: "ICU",
    title: "Intensive Care Unit",
    description: "Advanced critical care facility with 24/7 monitoring",
    icon: Activity,
    color: "text-red-600"
  },
  {
    id: 8,
    category: "ICU",
    title: "NICU Section",
    description: "Specialized neonatal intensive care for newborns",
    icon: Heart,
    color: "text-red-600"
  },
  {
    id: 9,
    category: "Operation Theatre",
    title: "Modern OT",
    description: "State-of-the-art operation theatre with advanced equipment",
    icon: Shield,
    color: "text-indigo-600"
  },
  {
    id: 10,
    category: "Operation Theatre",
    title: "Surgical Suite",
    description: "Advanced surgical facilities for complex procedures",
    icon: Shield,
    color: "text-indigo-600"
  },
  {
    id: 11,
    category: "Waiting Area",
    title: "Patient Waiting Lounge",
    description: "Comfortable waiting area with entertainment facilities",
    icon: Users,
    color: "text-orange-600"
  },
  {
    id: 12,
    category: "Waiting Area",
    title: "Emergency Waiting",
    description: "Dedicated emergency waiting area with quick access",
    icon: Activity,
    color: "text-orange-600"
  },
  {
    id: 13,
    category: "Laboratory",
    title: "Advanced Lab",
    description: "Modern diagnostic laboratory with automated equipment",
    icon: Microscope,
    color: "text-teal-600"
  },
  {
    id: 14,
    category: "Laboratory",
    title: "Pathology Section",
    description: "Comprehensive pathology services for accurate diagnosis",
    icon: Microscope,
    color: "text-teal-600"
  },
  {
    id: 15,
    category: "Pharmacy",
    title: "24/7 Pharmacy",
    description: "Well-stocked pharmacy with all essential medications",
    icon: Shield,
    color: "text-green-600"
  },
  {
    id: 16,
    category: "Pharmacy",
    title: "Medication Counter",
    description: "Efficient medication dispensing with expert guidance",
    icon: Shield,
    color: "text-green-600"
  }
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages = selectedCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openImageModal = (image: any, index: number) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: string) => {
    const newIndex = direction === 'next' 
      ? (currentImageIndex + 1) % filteredImages.length
      : (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    setCurrentImageIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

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
              Hospital Gallery
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-blue-100">
              Take a virtual tour of our modern healthcare facilities and patient-friendly environment
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {galleryCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={`transition-colors ${
                  selectedCategory === category 
                    ? "bg-blue-600 text-white" 
                    : "hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Showing <span className="font-semibold">{filteredImages.length}</span> images
              {selectedCategory !== "All" && (
                <span> in <span className="font-semibold">{selectedCategory}</span></span>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group cursor-pointer"
                onClick={() => openImageModal(image, index)}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <image.icon className={`h-16 w-16 ${image.color} opacity-50`} />
                    </div>
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white rounded-full p-3 shadow-lg">
                        <Eye className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <Badge variant="secondary" className="text-xs mb-2">
                      {image.category}
                    </Badge>
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                      {image.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {image.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No images found</h3>
              <p className="text-gray-600">Try selecting a different category</p>
            </div>
          )}
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-4xl w-full"
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:bg-white hover:bg-opacity-20"
            >
              <X className="h-6 w-6" />
            </Button>

            <div className="bg-white rounded-lg overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <selectedImage.icon className={`h-24 w-24 ${selectedImage.color} opacity-50`} />
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <Badge variant="secondary" className="mb-2">
                      {selectedImage.category}
                    </Badge>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedImage.title}
                    </h2>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">
                  {selectedImage.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    onClick={() => navigateImage('prev')}
                    disabled={filteredImages.length <= 1}
                  >
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>
                  
                  <span className="text-sm text-gray-500">
                    {currentImageIndex + 1} of {filteredImages.length}
                  </span>
                  
                  <Button
                    variant="outline"
                    onClick={() => navigateImage('next')}
                    disabled={filteredImages.length <= 1}
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Virtual Tour Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Virtual Tour
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience our hospital facilities through an immersive 360° virtual tour
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Maximize2 className="h-10 w-10 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      360° Virtual Tour
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Explore our facilities from the comfort of your home
                    </p>
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                      Start Virtual Tour
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Facilities by Numbers
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Total Beds</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Departments</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">8</div>
              <div className="text-blue-100">Operation Theatres</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">30</div>
              <div className="text-blue-100">ICU Beds</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
