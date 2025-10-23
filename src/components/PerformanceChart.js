import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

/**
 * data = [{name:'Week 1', avg:4.2}, ...]
 */
export default function PerformanceChart({ data }) {
  return (
    <div className="card p-3">
      <h6>Performance (Avg Rating) — last weeks</h6>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="#8b6bff" />
            <YAxis domain={[0,5]} />
            <Tooltip />
            <Line type="monotone" dataKey="avg" stroke="#ff79c6" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
