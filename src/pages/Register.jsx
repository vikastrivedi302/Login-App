import { useState } from "react";
import { registerUser } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    await registerUser(name, email, password);
    alert("Registration successful!");
    navigate("/login");
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-6 shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Register</h2>

      <input className="w-full border p-2 mb-3" placeholder="Name"
        onChange={(e) => setName(e.target.value)} />

      <input className="w-full border p-2 mb-3" placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} />

      <input className="w-full border p-2 mb-3" placeholder="Password"
        type="password" onChange={(e) => setPassword(e.target.value)} />

      <button className="w-full bg-green-600 text-white py-2 rounded"
        onClick={handleRegister}>
        Register
      </button>
    </div>
  );
}
