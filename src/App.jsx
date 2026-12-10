import { useEffect, useState } from "react";
import { fetchGuests, fetchGuestById } from "./api";
import GuestList from "./components/GuestList";
import GuestDetails from "./components/GuestDetails";

export default function App() {
  const [guests, setGuests] = useState([]);
  const [selectedGuestId, setSelectedGuestId] = useState(null);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch the full list of guests
  useEffect(() => {
    async function loadGuests() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchGuests();
        setGuests(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadGuests();
  }, []);

  // Fetch details for the selected guest
  useEffect(() => {
    if (!selectedGuestId) {
      setSelectedGuest(null);
      return;
    }

    async function loadGuest() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchGuestById(selectedGuestId);
        setSelectedGuest(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadGuest();
  }, [selectedGuestId]);

  const handleSelect = (id) => setSelectedGuestId(id);
  const handleBack = () => setSelectedGuestId(null);

  return (
    <div className="app">
      <h1>Fullstack Convention Center — Guest List</h1>

      {loading && <p className="status">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {!selectedGuestId ? (
        <GuestList guests={guests} onSelect={handleSelect} />
      ) : (
        <GuestDetails guest={selectedGuest} onBack={handleBack} />
      )}
    </div>
  );
}
