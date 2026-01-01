import { useEffect, useState } from "react";
import axios from "axios";

function AdminPanel() {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/locations")
      .then(res => setLocations(res.data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>📍 User Locations</h2>

      {locations.map((loc, index) => (
        <div key={index} style={{ marginBottom: 15 }}>
          <p><b>Lat:</b> {loc.latitude}</p>
          <p><b>Lng:</b> {loc.longitude}</p>
          <a
            href={`https://www.google.com/maps?q=${loc.latitude},${loc.longitude}`}
            target="_blank"
            rel="noreferrer"
          >
            View on Map
          </a>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default AdminPanel;
