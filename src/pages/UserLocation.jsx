import axios from "axios";

function UserLocation() {

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const data = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        };

        await axios.post("http://localhost:5000/api/save-location", data);
        alert("✅ Location saved successfully");
      },
      () => alert("❌ Permission denied")
    );
  };

  return (
    <div style={{ textAlign: "center", marginTop: 100 }}>
      <h2>📍 Location Verification</h2>
      <button onClick={getLocation}>Share My Location</button>
    </div>
  );
}

export default UserLocation;
