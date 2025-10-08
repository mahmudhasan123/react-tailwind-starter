import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const healthData = [
  {
    id: 1,
    date: "2025-09-24",
    weight: 72.5,
    calories: 2200,
    steps: 8500,
    heartRate: 72,
    sleepHours: 7.5,
  },
  {
    id: 2,
    date: "2025-09-25",
    weight: 72.3,
    calories: 2100,
    steps: 9200,
    heartRate: 70,
    sleepHours: 8.0,
  },
  {
    id: 3,
    date: "2025-09-26",
    weight: 72.2,
    calories: 2300,
    steps: 7900,
    heartRate: 73,
    sleepHours: 6.5,
  },
  {
    id: 4,
    date: "2025-09-27",
    weight: 72.4,
    calories: 2000,
    steps: 10000,
    heartRate: 69,
    sleepHours: 7.0,
  },
  {
    id: 5,
    date: "2025-09-28",
    weight: 72.1,
    calories: 2150,
    steps: 8700,
    heartRate: 71,
    sleepHours: 7.8,
  },
  {
    id: 6,
    date: "2025-09-29",
    weight: 71.9,
    calories: 1950,
    steps: 11000,
    heartRate: 68,
    sleepHours: 8.2,
  },
  {
    id: 7,
    date: "2025-09-30",
    weight: 71.7,
    calories: 2250,
    steps: 7300,
    heartRate: 72,
    sleepHours: 6.0,
  },
  {
    id: 8,
    date: "2025-10-01",
    weight: 71.8,
    calories: 2100,
    steps: 8900,
    heartRate: 70,
    sleepHours: 7.2,
  },
  {
    id: 9,
    date: "2025-10-02",
    weight: 71.6,
    calories: 2050,
    steps: 9500,
    heartRate: 69,
    sleepHours: 7.9,
  },
  {
    id: 10,
    date: "2025-10-03",
    weight: 71.5,
    calories: 2000,
    steps: 10200,
    heartRate: 68,
    sleepHours: 8.1,
  },
];

const HealthChart = () => {
  return (
    <div className="mx-6 my-12">
      <BarChart width={400} height={300} data={healthData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar
          dataKey="heartRate"
          fill="#8884d8"
          activeBar={<Rectangle fill="pink" stroke="blue" />}
        />
        <Bar
          dataKey="sleepHours"
          fill="#82ca9d"
          activeBar={<Rectangle fill="gold" stroke="purple" />}
        />
      </BarChart>
    </div>
  );
};

export default HealthChart;
