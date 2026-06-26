const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let appointments = [];

// Create Appointment
app.post("/appointments", (req, res) => {
  const { name, date, time } = req.body;

  if (!name || !date || !time) {
    return res.status(400).json({
      message: "Name, date and time are required"
    });
  }

  const conflict = appointments.find(
    a => a.date === date && a.time === time
  );

  if (conflict) {
    return res.status(400).json({
      message: "Time slot already booked"
    });
  }

  const appointment = {
    id: appointments.length + 1,
    name,
    date,
    time
  };

  appointments.push(appointment);

  res.status(201).json({
    message: "Appointment scheduled successfully",
    appointment
  });
});

// Get All Appointments
app.get("/appointments", (req, res) => {
  res.json(appointments);
});

// Get Appointment by ID
app.get("/appointments/:id", (req, res) => {
  const appointment = appointments.find(
    a => a.id === parseInt(req.params.id)
  );

  if (!appointment) {
    return res.status(404).json({
      message: "Appointment not found"
    });
  }

  res.json(appointment);
});

// Update Appointment
app.put("/appointments/:id", (req, res) => {
  const appointment = appointments.find(
    a => a.id === parseInt(req.params.id)
  );

  if (!appointment) {
    return res.status(404).json({
      message: "Appointment not found"
    });
  }

  const { name, date, time } = req.body;

  if (!name || !date || !time) {
    return res.status(400).json({
      message: "Name, date and time are required"
    });
  }

  const conflict = appointments.find(
    a =>
      a.id !== appointment.id &&
      a.date === date &&
      a.time === time
  );

  if (conflict) {
    return res.status(400).json({
      message: "Time slot already booked"
    });
  }

  appointment.name = name;
  appointment.date = date;
  appointment.time = time;

  res.json({
    message: "Appointment updated successfully",
    appointment
  });
});

// Delete Appointment
app.delete("/appointments/:id", (req, res) => {
  const index = appointments.findIndex(
    a => a.id === parseInt(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Appointment not found"
    });
  }

  appointments.splice(index, 1);

  res.json({
    message: "Appointment cancelled successfully"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});