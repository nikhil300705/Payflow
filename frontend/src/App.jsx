import { Routes, Route, Link } from "react-router-dom";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import Dashboard from "./pages/Dashboard";
import SendMoney from "./pages/SendMoney";

function DemoHome() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white rounded-xl shadow-md border border-slate-200 p-8">
        <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold text-amber-800 bg-amber-100 rounded-full">
          Portfolio Demo Application — Test Credentials Only (No Real Money)
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          PayFlow — Full-Stack Transaction &amp; Workflow Demo
        </h1>
        <p className="text-slate-600 text-sm mb-6">
          Built by Nikhileswar Appari using React, TailwindCSS, Node.js, Express, JWT, and MongoDB to demonstrate atomic peer-to-peer balance transfers and user search.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/signin"
            className="px-5 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800"
          >
            Demo Sign In
          </Link>
          <Link
            to="/signup"
            className="px-5 py-2.5 bg-white text-slate-900 text-sm font-medium rounded-lg border border-slate-300 hover:bg-slate-100"
          >
            Create Test Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DemoHome />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/send" element={<SendMoney />} />
    </Routes>
  );
}