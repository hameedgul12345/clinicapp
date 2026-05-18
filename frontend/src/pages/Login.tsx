import { useState, type ChangeEvent, type FormEvent } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { serverUrl } from "../config";

interface LoginForm {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      // ✅ Correct login route
      const res = await axios.post(
          `${serverUrl}/api/users/signin`,
        form
      );

      alert(res.data.message || "Login successful");

      // Optional token storage
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      // Optional user storage
      if (res.data.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );
      }

      navigate("/dashboard");

    } catch (err: any) {
      alert(
        err.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-blue-50 to-blue-100">

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 items-center justify-center p-10">
        <div className="max-w-md text-center space-y-6">

          <h1 className="text-4xl font-bold text-blue-700">
            Welcome Back 👨‍⚕️
          </h1>

          <p className="text-gray-600">
            Login to manage patients, appointments,
            prescriptions, and clinic operations securely.
          </p>

          <div className="bg-white p-6 rounded-2xl shadow-md space-y-3">
            <h3 className="font-semibold text-blue-600">
              System Features
            </h3>

            <ul className="text-sm text-gray-600 space-y-2">
              <li>✔ Patient records access</li>
              <li>✔ Appointment scheduling</li>
              <li>✔ Prescription management</li>
              <li>✔ Role-based dashboard</li>
            </ul>
          </div>

          <div className="text-sm text-gray-500">
            Secure Healthcare System • 2026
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
            Sign In
          </h2>

          {/* Email */}
          <input
            name="email"
            type="email"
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

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>

          <p className="text-center text-sm text-gray-500">
            Don’t have an account?{" "}
            <Link
              to="/"
              className="text-blue-600 font-medium"
            >
              Sign up
            </Link>
          </p>
        </form>

      </div>
    </div>
  );
};

export default Login;