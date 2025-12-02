import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";
import LoginForm from "./pages/Login";
import RegisterForm from "./pages/Register";
import ExpenseManager from "./pages/ExpenseManager";
import ContentManager from "./pages/ContentManager";
import ExpenseSummary from "./pages/ExpenseSummary";
import { LogOut, DollarSign, FileText } from "lucide-react";


export default function App() {
  const [token, setToken] = useState(() => {
    return localStorage.getItem('authToken');
  });

  const login = (newToken) => {
    setToken(newToken);
    localStorage.setItem('authToken', newToken);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('authToken');
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
          
          {/* Header */}
            <div className="flex justify-between items-center px-4 sm:px-8 lg:px-16 py-6 bg-gray-900/50 backdrop-blur-sm">
              <h1 className="text-5xl font-bold text-white">
                EXPENSE <span className="text-blue-500">TRACKER</span>
              </h1>

            {token && (
              <div className="flex gap-4 items-center">
                <Link
                  to="/expenses"
                  className="px-4 py-2 rounded-lg text-gray-300 hover:text-white"
                >
                  <DollarSign size={20} className="inline mr-1" />
                  Expenses
                </Link>

                <Link
                  to="/content"
                  className="px-4 py-2 rounded-lg text-gray-300 hover:text-white"
                >
                  <FileText size={20} className="inline mr-1" />
                  Content
                </Link>

                <Link
                  to="/summary"
                  className="px-4 py-2 rounded-lg text-gray-300 hover:text-white"
                >
                  <FileText size={20} className="inline mr-1" />
                  Summary
                </Link>

                <button onClick={logout} className="text-red-500">
                  <LogOut size={20} />
                </button>
              </div>
            )}
            </div>

          {/* Routes */}
          <div className="py-8 px-4 sm:px-6 lg:px-8">
            <Routes>
              {!token && (
                <>
                  <Route path="/login" element={<LoginForm />} />
                  <Route path="/register" element={<RegisterForm />} />
                  <Route path="*" element={<Navigate to="/login" />} />
                </>
              )}

              {token && (
                <>
                  <Route path="/expenses" element={<ExpenseManager />} />
                  <Route path="/content" element={<ContentManager />} />
                  <Route path="/summary" element={<ExpenseSummary />} />
                  <Route path="*" element={<Navigate to="/expenses" />} />
                </>
              )}
            </Routes>
          </div>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}
