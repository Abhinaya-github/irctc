import { useEffect, useState } from "react";
import axios from "axios";

export default function PassengerList() {
  const [list, setList] = useState([]);

  useEffect(() => {
    axios.get("/api/passenger/list/").then(res => setList(res.data));
  }, []);

  return (
    <div>
      <h2>Passengers</h2>
      {list.map(p => (
        <p key={p.id}>{p.name} - {p.age} - {p.gender}</p>
      ))}
    </div>
  );
}
