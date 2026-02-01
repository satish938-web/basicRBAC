import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  const handleRegister = () => {
    // backend later
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold mb-4">Register</h2>

        <select
          className="w-full border p-2 mb-4"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={handleRegister}
          className="w-full bg-purple-500 text-white py-2 rounded"
        >
          Register
        </button>
      </div>
    </div>
  );
}