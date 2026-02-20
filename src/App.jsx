import { useState, useEffect } from "react";
import axios from "axios";
import Landing from "./Landing";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState("landing");

  const API = "https://ai-saas-backend-ewnp.onrender.com";

  useEffect(() => {
    if (token) fetchHistory();
  }, [token]);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API}/ai/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const register = async () => {
    try {
      await axios.post(`${API}/auth/register`, { email, password });
      alert("Registered! Now login.");
    } catch {
      alert("Registration failed");
    }
  };

  const login = async () => {
    try {
      const res = await axios.post(`${API}/auth/login`, { email, password });
      localStorage.setItem("token", res.data.access_token);
      setToken(res.data.access_token);
      setPage("app");
    } catch {
      alert("Login failed");
    }
  };

  const analyze = async () => {
    if (!file) {
      alert("Please choose a file first");
      return;
    }

    setLoading(true);
    setResult("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${API}/ai/analyze`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setResult(res.data.ai_output);
      fetchHistory();
    } catch (err) {
      console.error(err);
      setResult("❌ AI processing failed.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ DELETE FUNCTION
  const deleteItem = async (id) => {
    if (!window.confirm("Delete this result?")) return;

    try {
      await axios.delete(`${API}/ai/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchHistory();
      setResult("");
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setHistory([]);
    setResult("");
    setPage("landing");
  };

  const newAnalysis = () => {
    setResult("");
    setFile(null);
  };

  // 👉 LANDING PAGE
  if (page === "landing") {
    return <Landing onEnter={() => setPage("app")} />;
  }

  // 🔐 LOGIN PAGE
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
          <h1 className="text-2xl font-bold mb-6 text-center">
            AI Resume Analyzer
          </h1>

          <input
            className="w-full border p-2 rounded mb-3"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full border p-2 rounded mb-4"
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="w-full bg-blue-600 text-white py-2 rounded mb-2 hover:bg-blue-700"
            onClick={login}
          >
            Login
          </button>

          <button
            className="w-full bg-gray-200 py-2 rounded hover:bg-gray-300"
            onClick={register}
          >
            Register
          </button>
        </div>
      </div>
    );
  }

  // 🧭 DASHBOARD
  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md p-4 flex flex-col">
        <h2 className="text-xl font-bold mb-6">AI SaaS</h2>

        <button
          onClick={newAnalysis}
          className="bg-green-600 text-white py-2 rounded mb-4 hover:bg-green-700"
        >
          + New Analysis
        </button>

        {/* History */}
        <div className="flex-1 overflow-y-auto">
          <h3 className="text-sm font-semibold mb-2 text-gray-600">
            History
          </h3>

          {history.length === 0 && (
            <p className="text-xs text-gray-400">No analyses yet</p>
          )}

          {history.map((item) => (
            <div
              key={item.id}
              className="text-xs bg-gray-100 p-2 mb-2 rounded hover:bg-gray-200"
            >
              <div
                className="cursor-pointer mb-1"
                onClick={() => setResult(item.ai_output)}
              >
                {item.ai_output.slice(0, 80)}...
              </div>

              <button
                onClick={() => deleteItem(item.id)}
                className="text-red-500 text-[10px]"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={logout}
          className="mt-4 bg-red-500 text-white py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Main */}
      <div className="flex-1 p-8">
        {/* ✅ HEADER WITH BACK BUTTON */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">
            Upload Resume for AI Analysis
          </h1>

          <button
            onClick={() => setPage("landing")}
            className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
          >
            ⬅ Back
          </button>
        </div>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="mb-4"
        />

        <br />

        <button
          onClick={analyze}
          disabled={loading}
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "⏳ Analyzing..." : "Analyze with AI"}
        </button>

        {/* RESULT */}
        {result && (
          <div className="mt-6 bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="font-bold text-lg mb-4">AI Analysis Result</h2>
            <pre className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {result}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}