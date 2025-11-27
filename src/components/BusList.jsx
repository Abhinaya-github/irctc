import { useEffect, useState } from "react";
import axios from "axios";

export default function BusList() {
  const [buses, setBuses] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/buses/")
      .then(res => setBuses(res.data));
  }, []);

  const filtered = buses.filter(bus =>
    bus.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Available Buses</h2>

      <input
        placeholder="Search buses..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map((bus) => (
        <div key={bus.id}>
          <p><b>{bus.name}</b> - {bus.route}</p>
        </div>
      ))}
    </div>
  );
}
