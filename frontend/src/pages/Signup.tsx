import { useState, type ChangeEvent, type FormEvent } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { serverUrl } from "../config";

interface SignupForm {
  name: string;
  email: string;
  password: string;
  role: "doctor" | "receptionist" | "admin";
  phone: string;
  specialization: string;
}

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState<SignupForm>({
    name: "",
    email: "",
    password: "",
    role: "doctor",
    phone: "",
    specialization: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${serverUrl}/api/users/signup`,
        form
      );

      alert(res.data.message || "Account created successfully!");
      navigate("/login");
    } catch (err: unknown) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message
        : err instanceof Error
        ? err.message
        : "Signup failed";

      alert(message);
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-blue-50 to-blue-100">

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 items-center justify-center p-10">
        <div className="max-w-md text-center space-y-6">

          <h1 className="text-4xl font-bold text-blue-700">
            Clinic Management System
          </h1>

          <p className="text-gray-600">
            Manage doctors, receptionists, appointments, and hospital operations efficiently.
          </p>

          <div className="bg-white p-6 rounded-2xl shadow-md space-y-3">
            <h3 className="font-semibold text-blue-600">System Features</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>✔ Staff management</li>
              <li>✔ Appointment handling</li>
              <li>✔ Secure records</li>
              <li>✔ Role-based access</li>
            </ul>
          </div>

          <div className="text-sm text-gray-500">
            © 2026 Clinic System
          </div>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6">

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-4"
        >
          <h2 className="text-3xl font-bold text-center text-blue-600">
            Create Account
          </h2>

          {/* Name */}
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />

          {/* Email */}
          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />

          {/* Password */}
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />

          {/* Role (NO patient) */}
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          >
            <option value="doctor">Doctor</option>
            <option value="receptionist">Receptionist</option>
            <option value="admin">Admin</option>
          </select>

          {/* Phone */}
          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          {/* Specialization */}
          <input
            name="specialization"
            placeholder="Specialization (for doctors)"
            value={form.specialization}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Create Account
          </button>

          <p className="text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-medium">
              Login
            </Link>
          </p>
        </form>

      </div>
    </div>
  );
};

export default Signup;