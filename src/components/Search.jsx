import { useState } from "react";
import axios from "axios";

export default function SearchTrain() {
  const [s, setS] = useState("");
  const [d, setD] = useState("");
  const [date, setDate] = useState("");
  const [trains, setTrains] = useState([]);

  const search = async () => {
    const res = await axios.get(`/api/train/search/?source=${s}&destination=${d}&date=${date}`);
    setTrains(res.data);
  };

  return (
    <div>
      <h2>Search Train</h2>
      <input placeholder="Source" onChange={e=>setS(e.target.value)} />
      <input placeholder="Destination" onChange={e=>setD(e.target.value)} />
      <input placeholder="Date" onChange={e=>setDate(e.target.value)} />
      <button onClick={search}>Search</button>

      {trains.map(t => (
        <div key={t.id}>
          <p>{t.train_name} - Seats: {t.seats}</p>
        </div>
      ))}
    </div>
  );
}
