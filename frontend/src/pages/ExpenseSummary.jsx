import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { API_URL } from "../config";
import {Loader} from 'lucide-react'

function ExpenseSummary() {
  const { token } = useContext(AuthContext);
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);

    const fetchSummary = async () => {
    try {
        const response = await fetch(`${API_URL}/expenses/summary/monthly`, {
        headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        console.log(data);
        setSummary(data.summary || []);
    } catch (error) {
        console.error("Error loading summary", error);
    } finally {
        setLoading(false);
    }
    };

  useEffect(() => {
    fetchSummary();
  }, []);

  if (loading) return <Loader size={20} className="text-white" />;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Monthly Summary</h2>
        
        {summary.length === 0 && (
          <p className="text-gray-500">No spending yet this month.</p>
        )}

        <ul className="space-y-2">
          {summary.map((item, idx) => (
            <li key={idx} className="flex justify-between text-gray-700 font-medium">
              <span>{item.category}</span>
              <span>${item.total.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ExpenseSummary