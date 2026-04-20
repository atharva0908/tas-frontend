import React, { useEffect, useState } from "react";
import API from "./api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [appointments, setAppointments] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchAppointments = async () => {
    const res = await API.get("/");
    setAppointments(res.data);
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const getDaysLeft = (date) => {
    const today = new Date();
    const appDate = new Date(date);
    const diff = appDate - today;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const [formData, setFormData] = useState({
    technician_name: "",
    customer_name: "",
    service_type: "",
    appointment_date: "",
    appointment_time: "",
    location: "",
    service_charge: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await API.put(`/${editId}`, formData);
        toast.success("Updated Successfully ✏️");
        setEditId(null);
      } else {
        await API.post("/", formData);
        toast.success("Appointment Added ✅");
      }

      fetchAppointments();

      setFormData({
        technician_name: "",
        customer_name: "",
        service_type: "",
        appointment_date: "",
        appointment_time: "",
        location: "",
        service_charge: ""
      });

      const modal = window.bootstrap.Modal.getInstance(
        document.getElementById("appointmentModal")
      );
      modal.hide();

    } catch (err) {
      toast.error("Something went wrong ❌");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      await API.delete(`/${id}`);
      toast.success("Deleted Successfully ❌");
      fetchAppointments();
    }
  };

  const handleEdit = (a) => {
    setFormData({
      technician_name: a.technician_name,
      customer_name: a.customer_name,
      service_type: a.service_type,
      appointment_date: a.appointment_date,
      appointment_time: a.appointment_time,
      location: a.location,
      service_charge: a.service_charge
    });

    setEditId(a.appointment_id);

    const modal = new window.bootstrap.Modal(
      document.getElementById("appointmentModal")
    );
    modal.show();
  };

  return (
    <div className="container mt-5">
      <h2>Technician Appointments</h2>

      <button
        className="btn btn-success mb-3"
        data-bs-toggle="modal"
        data-bs-target="#appointmentModal"
      >
        Add Appointment ➕
      </button>

      {/* 🔔 Toast Container */}
      <ToastContainer position="top-right" autoClose={2000} />

      {/* MODAL */}
      <div className="modal fade" id="appointmentModal" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">
                {editId ? "Edit Appointment" : "Add Appointment"}
              </h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleSubmit}>

                <input name="technician_name" placeholder="Technician"
                  value={formData.technician_name}
                  onChange={handleChange}
                  className="form-control mb-2" required />

                <input name="customer_name" placeholder="Customer"
                  value={formData.customer_name}
                  onChange={handleChange}
                  className="form-control mb-2" required />

                <input name="service_type" placeholder="Service"
                  value={formData.service_type}
                  onChange={handleChange}
                  className="form-control mb-2" required />

                <input type="date" name="appointment_date"
                  value={formData.appointment_date}
                  onChange={handleChange}
                  className="form-control mb-2" required />

                <input type="time" name="appointment_time"
                  value={formData.appointment_time}
                  onChange={handleChange}
                  className="form-control mb-2" required />

                <input name="location" placeholder="Location"
                  value={formData.location}
                  onChange={handleChange}
                  className="form-control mb-2" required />

                <input type="number" name="service_charge" placeholder="Charge"
                  value={formData.service_charge}
                  onChange={handleChange}
                  className="form-control mb-2" required />

                <button className="btn btn-primary w-100">
                  {editId ? "Update Appointment" : "Add Appointment"}
                </button>

              </form>
            </div>

          </div>
        </div>
      </div>

      {/* TABLE */}
      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Technician</th>
            <th>Customer</th>
            <th>Service</th>
            <th>Date</th>
            <th>Days Left</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((a) => (
            <tr key={a.appointment_id}>
              <td>{a.technician_name}</td>
              <td>{a.customer_name}</td>
              <td>{a.service_type}</td>
              <td>{a.appointment_date}</td>
              <td>{getDaysLeft(a.appointment_date)}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(a)}
                >
                  Edit ✏️
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(a.appointment_id)}
                >
                  Delete ❌
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;