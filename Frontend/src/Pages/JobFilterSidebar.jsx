import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icons for React-Leaflet (ESM compatible)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL("leaflet/dist/images/marker-icon-2x.png", import.meta.url).href,
  iconUrl: new URL("leaflet/dist/images/marker-icon.png", import.meta.url).href,
  shadowUrl: new URL("leaflet/dist/images/marker-shadow.png", import.meta.url).href,
});

const JobFilterSidebar = ({ job }) => {
  const [coordinates, setCoordinates] = useState({ lat: 40.705825, lng: -74.118086 }); // default New York

  const jobTitle = job?.title || "Corporate Solutions Executive";
  const jobType = job?.job_type || "Full Time";
  const experience = job?.experience_level || "1-2 Years";
  const degree = job?.degree || "Master";
  const locationName = job?.location || "New York, USA";

  // Geocode location string to coordinates
  useEffect(() => {
    const fetchCoordinates = async () => {
      if (!locationName) return;
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            locationName
          )}`
        );
        const data = await res.json();
        if (data && data.length > 0) {
          setCoordinates({ lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) });
        }
      } catch (err) {
        console.error("Failed to fetch coordinates:", err);
      }
    };
    fetchCoordinates();
  }, [locationName]);

  return (
    <div className="w-full bg-[#E9F3F2] p-6 rounded-lg space-y-6">
      <h2 className="font-semibold text-lg mb-2">Job Overview</h2>
      <hr />

      {/* Job Details */}
      <div>
        <p className="text-sm text-gray-500">Job Title</p>
        <p className="font-medium">{jobTitle}</p>
      </div>

      <div>
        <p className="text-sm text-gray-500">Job Type</p>
        <p className="font-medium">{jobType}</p>
      </div>

      <div>
        <p className="text-sm text-gray-500">Experience</p>
        <p className="font-medium">{experience}</p>
      </div>

      <div>
        <p className="text-sm text-gray-500">Degree</p>
        <p className="font-medium">{degree}</p>
      </div>

      <div>
        <p className="text-sm text-gray-500">Location</p>
        <p className="font-medium">{locationName}</p>
      </div>

      <div className="rounded-xl overflow-hidden border border-gray-300">
        <MapContainer
          center={[coordinates.lat, coordinates.lng]}
          zoom={13}
          scrollWheelZoom={false}
          style={{ height: "200px", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          <Marker position={[coordinates.lat, coordinates.lng]}>
            <Popup>{locationName} is located here.</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};

export default JobFilterSidebar;
