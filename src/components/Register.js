import { useState } from "react";

function Register({ text }) {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    city: "",
    date: "",
    slot: "",
    count: 1,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = (e) => {
    e.preventDefault();
    alert("Free darshan registration submitted 🙏");
    // API call will be added in next step
  };

  return (
    <div className="register">
      <h2>{text.registerBtn}</h2>

      <form onSubmit={submitForm}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input
          name="mobile"
          placeholder="Mobile Number"
          onChange={handleChange}
          required
        />
        <input
          name="city"
          placeholder="City"
          onChange={handleChange}
          required
        />

        <input type="date" name="date" onChange={handleChange} required />

        <select name="slot" onChange={handleChange} required>
          <option value="">Select Time Slot</option>
          <option value="Morning">Morning</option>
          <option value="Evening">Evening</option>
        </select>

        <input
          type="number"
          name="count"
          min="1"
          placeholder="Number of Devotees"
          onChange={handleChange}
        />

        <button type="submit">Submit (Free)</button>
      </form>

      <p className="note">
        ⚠️ This is a free devotee registration. Darshan is subject to ashram
        rules.
      </p>
    </div>
  );
}

export default Register;
