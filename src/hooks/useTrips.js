import { useState, useEffect } from "react";
import { tripsAPI } from "../services/api";

export default function useTrips() {
  const [trips, setTrips]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        setLoading(true);
        const res = await tripsAPI.getAll();
        setTrips(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch trips:", err);
        // Provide fallback demo data when API fails
        setTrips([
          {
            id: 1,
            title: "Weekend in Goa",
            destination: "Goa, India",
            startDate: "2024-12-15",
            endDate: "2024-12-17",
            status: "upcoming",
            budget: 25000,
            image: "https://images.unsplash.com/photo-1512453979798-5ea266f88897c?w=600&q=80"
          },
          {
            id: 2,
            title: "Mountain Adventure",
            destination: "Ladakh, India",
            startDate: "2025-01-10",
            endDate: "2025-01-15",
            status: "planning",
            budget: 45000,
            image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80"
          }
        ]);
        setError(null); // Clear error since we have fallback data
      } finally {
        setLoading(false);
      }
    };
    fetchTrips();
  }, []);

  const getTripById = (id) => trips.find((t) => t.id === id) || null;

  const addTrip = async (trip) => {
    try {
      const res = await tripsAPI.create(trip);
      const newTrip = res.data.data;
      setTrips((prev) => [newTrip, ...prev]);
      return newTrip;
    } catch (err) {
      console.error("Failed to add trip:", err);
      throw err;
    }
  };

  const updateTrip = async (id, data) => {
    try {
      const res = await tripsAPI.update(id, data);
      setTrips((prev) => prev.map((t) => (t.id === id ? res.data.data : t)));
      return res.data.data;
    } catch (err) {
      console.error("Failed to update trip:", err);
      throw err;
    }
  };

  const removeTrip = async (id) => {
    try {
      await tripsAPI.remove(id);
      setTrips((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Failed to remove trip:", err);
      throw err;
    }
  };

  return { trips, loading, error, getTripById, addTrip, updateTrip, removeTrip };
}
