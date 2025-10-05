"use client";
import { useState } from "react";
import dynamic from "next/dynamic";

const MapComponent = dynamic(() => import("./MapComponent"), { ssr: false });
const LocationPicker = dynamic(
  () => import("./LocationPicker").then((mod) => mod.LocationPicker),
  { ssr: false }
);
const CurrentLocation = dynamic(
  () => import("./CurrentLocation").then((mod) => mod.CurrentLocation),
  { ssr: false }
);

export default function RepairReportForm() {
  const [formData, setFormData] = useState({
    description: "",
    category: "sidewalk",
  });
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Image size should be less than 2MB");
        return;
      }
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleLocationSelect = (lat, lng) => setSelectedLocation({ lat, lng });
  const handleCurrentLocationFound = (lat, lng) => {
    setCurrentLocation({ lat, lng });
    setSelectedLocation({ lat, lng });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedImage || !selectedLocation) {
      alert("Please select an image and location");
      return;
    }

    setIsSubmitting(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("image", selectedImage);
      formDataToSend.append("category", formData.category);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("latitude", selectedLocation.lat.toString());
      formDataToSend.append("longitude", selectedLocation.lng.toString());

      const response = await fetch("/api/repair-reports", {
        method: "POST",
        body: formDataToSend,
      });

      const result = await response.json();

      if (result.success) {
        alert("Report submitted successfully!");
        setFormData({ description: "", category: "sidewalk" });
        setSelectedImage(null);
        setImagePreview(null);
        setSelectedLocation(null);
        document.getElementById("image-upload").value = "";
      } else {
        alert("Error submitting report: " + result.error);
      }
    } catch (error) {
      console.error("Error submitting report:", error);
      alert("Error submitting report");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto bg-white p-8 rounded-2xl border border-gray-200">
      <h2 className="text-3xl font-semibold tracking-tight text-gray-900 mb-6">
        Report a Repair Issue
      </h2>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Photo *
              </label>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
              {imagePreview && (
                <div className="mt-3 border border-gray-200 rounded-lg overflow-hidden">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-48 object-cover"
                  />
                </div>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, category: e.target.value }))
                }
                className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              >
                <option value="sidewalk">Broken Sidewalk</option>
                <option value="streetlight">Street Light</option>
                <option value="swing">Playground Swing</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                rows="4"
                placeholder="Describe the issue in detail..."
                required
              />
            </div>
          </div>

          {/* Right Column - Map */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Location on Map *
            </label>
            <p className="text-sm text-gray-500 mb-3">
              Click on the map to pinpoint the exact issue location
            </p>

            <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
              <MapComponent
                center={currentLocation || [40.7128, -74.006]}
                zoom={13}
              >
                <CurrentLocation onLocationFound={handleCurrentLocationFound} />
                <LocationPicker onLocationSelect={handleLocationSelect} />
              </MapComponent>
            </div>

            {/*selectedLocation ? (
              <div className="mt-3 p-3 border border-green-200 bg-green-50 rounded-lg text-sm text-green-800">
                <strong>Selected Location:</strong>
                <br />
                Latitude: {selectedLocation.lat.toFixed(6)}
                <br />
                Longitude: {selectedLocation.lng.toFixed(6)}
              </div>
            ) : (
              <div className="mt-3 p-3 border border-yellow-200 bg-yellow-50 rounded-lg text-sm text-yellow-800">
                Click on the map to select a location
              </div>
            )*/}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !selectedImage || !selectedLocation}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium transition-all duration-200 hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? "Processing..." : "Submit Repair Report"}
        </button>
      </form>
    </div>
  );
}
