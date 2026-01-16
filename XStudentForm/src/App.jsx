import { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    username: "",
    college: "",
    email: "",
    password: "",
    address: "",
  });

  const [errors, setErrors] = useState({});

  
  // validation logic
  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.username.trim()) {
      newErrors.username = "Username is required";
    } else if (form.username !== form.username.toLowerCase()) {
      newErrors.username = "Username must be lowercase only";
    }

    if (!form.college.trim()) newErrors.college = "College is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.password.trim()) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!form.address.trim()) newErrors.address = "Address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: "" })); // clear error on change
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form submitted successfully 🎉\n" + JSON.stringify(form, null, 2));
      setForm({
        name: "",
        username: "",
        college: "",
        email: "",
        password: "",
        address: "",
      });
      setErrors({});
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Student Registration Form</h1>
        <form className="form" onSubmit={handleSubmit} noValidate>
          {["name", "username", "college", "email", "password", "address"].map(
            (field) => (
              <div key={field} className="field">
                <label htmlFor={field}>
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
                <input
                  id={field}
                  type={field === "password" ? "password" : "text"}
                  name={field}
                  value={form[field]}
                  placeholder={`Enter ${field}`}
                  onChange={handleChange}
                />
                {errors[field] && <span className="error">{errors[field]}</span>}
              </div>
            )
          )}
          <button className="btn primary" type="submit">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}