import React, { useState, useEffect } from "react";

function App() {
  const [participants, setParticipants] = useState([]);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    workshop: ""
  });

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("participants")) || [];
    setParticipants(savedData);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const duplicate = participants.find(
      (p) => p.email === formData.email
    );

    if (duplicate) {
      setMessage("You have already registered!");
      return;
    }

    const newParticipant = {
      id: "REG" + (participants.length + 1),
      ...formData
    };

    const updatedParticipants = [...participants, newParticipant];

    setParticipants(updatedParticipants);

    localStorage.setItem(
      "participants",
      JSON.stringify(updatedParticipants)
    );

    setMessage(
      `Registration Successful! Your ID is ${newParticipant.id}`
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      workshop: ""
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Workshop Registration System</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="tel"
          name="phone"
          placeholder="Enter Phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <br /><br />

        <select
          name="workshop"
          value={formData.workshop}
          onChange={handleChange}
          required
        >
          <option value="">Select Workshop</option>
          <option value="React">React Workshop</option>
          <option value="Java">Java Workshop</option>
          <option value="AI">AI Workshop</option>
        </select>

        <br /><br />

        <button type="submit">Register</button>
      </form>

      {message && (
        <h3 style={{ color: "green" }}>
          {message}
        </h3>
      )}

      <hr />

      <h2>Registered Participants</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Workshop</th>
          </tr>
        </thead>

        <tbody>
          {participants.map((participant) => (
            <tr key={participant.id}>
              <td>{participant.id}</td>
              <td>{participant.name}</td>
              <td>{participant.email}</td>
              <td>{participant.phone}</td>
              <td>{participant.workshop}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;