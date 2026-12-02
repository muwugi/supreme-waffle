
import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [queue, setQueue] = useState([]);
  const [current, setCurrent] = useState(null);
  const [number, setNumber] = useState(1);

  function addCustomer() {
    if (name.trim() === "") {
      alert("Please enter customer name.");
      return;
    }

    const customer = {
      id: number,
      name: name,
      ticket: "A" + String(number).padStart(3, "0")
    };

    setQueue([...queue, customer]);
    setNumber(number + 1);
    setName("");
  }

  function callNext() {
    if (current !== null) {
      alert("Please complete the current customer first.");
      return;
    }

    if (queue.length === 0) {
      alert("No customers in the waiting list.");
      return;
    }

    setCurrent(queue[0]);
    setQueue(queue.slice(1));
  }

  function completeTransaction() {
    setCurrent(null);
  }

  return (
    <div className="container">
      <h1>QTrack</h1>
      <p>Queue Management System</p>

      <div className="card">
        <h2>Register Customer</h2>
        <input
          type="text"
          placeholder="Enter customer name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={addCustomer}>Get Queue Number</button>
      </div>

      <div className="card current">
        <h2>Now Serving</h2>
        {current ? (
          <>
            <h1>{current.ticket}</h1>
            <p>{current.name}</p>
            <button onClick={completeTransaction}>
              Complete Transaction
            </button>
          </>
        ) : (
          <p>No customer currently being served.</p>
        )}

        <button onClick={callNext}>Call Next</button>
      </div>

      <div className="card">
        <h2>Waiting List ({queue.length})</h2>

        {queue.length === 0 ? (
          <p>No customers waiting.</p>
        ) : (
          queue.map((customer) => (
            <div className="customer" key={customer.id}>
              <strong>{customer.ticket}</strong>
              <span>{customer.name}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
