import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("user"); // الافتراضي user
  const [favorites, setFavorites] = useState([]); // مصفوفة فارغة للاهتمامات
  const [AdminRole,setAdminRole] = useState(true)

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await api.post("/register", { email, password, name, role, favorites,  cart: [], balance: 0  });
      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const GETER = async () => {
      api.get('/users').then(res => {
        let count = 0;
        res.data.map(e => {
          return e.role == 'admin' ? count++ : null
        })
        setAdminRole(count >= 2 ?false:true)
      })
    }
    GETER()
  },[])
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">📝 Register</h2>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          {/* Full Name */}
          <input
            type="text"
            placeholder="Full Name"
            className="p-3 rounded-lg border border-gray-700 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded-lg border border-gray-700 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="p-3 rounded-lg border border-gray-700 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Role اختيار */}
        {AdminRole && (  <select
            className="p-3 rounded-lg border border-gray-700 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">👤 User</option>
            <option value="admin">🛠 Admin</option>
            <option value="editor">✏️ Editor</option>
          </select>)}

          {/* Register Button */}
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 transition p-3 rounded-lg font-semibold"
          >
            Register
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-4">
          <p className="text-sm text-gray-400">
            عندك حساب؟{" "}
            <Link to="/login" className="text-green-400 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
