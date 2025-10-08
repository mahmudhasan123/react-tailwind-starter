import React from "react";
import { Cell, Pie, PieChart, Tooltip } from "recharts";

const data = [
  { name: "Rent", amount: 1200 },
  { name: "Groceries", amount: 450 },
  { name: "Utilities", amount: 200 },
  { name: "Transportation", amount: 150 },
  { name: "Entertainment", amount: 100 },
  { name: "Health", amount: 80 },
  { name: "Dining Out", amount: 120 },
  { name: "Education", amount: 300 },
  { name: "Savings", amount: 500 },
];

const CostChart = () => {
  return (
    <div>
      <PieChart
        width={400}
        height={300}
        margin={{
          top: 30,
          right: 30,
          left: 30,
          bottom: 30,
        }}
      >
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={120}
          fill="#8884d8"
          dataKey="amount"
        ></Pie>
        <Tooltip></Tooltip>
      </PieChart>
    </div>
  );
};

export default CostChart;
