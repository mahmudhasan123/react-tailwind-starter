import React from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const resultData = [
  {
    id: "S001",
    name: "Alice",
    Math: 88,
    Science: 71,
    English: 85,
  },
  {
    id: "S002",
    name: "Ben",
    Math: 76,
    Science: 92,
    English: 79,
  },
  {
    id: "S003",
    name: "Cara",
    Math: 94,
    Science: 69,
    English: 92,
  },
  {
    id: "S004",
    name: "David",
    Math: 67,
    Science: 53,
    English: 70,
  },
  {
    id: "S005",
    name: "Ella",
    Math: 85,
    Science: 60,
    English: 88,
  },
  {
    id: "S006",
    name: "Frank",
    Math: 78,
    Science: 94,
    English: 80,
  },
  {
    id: "S007",
    name: "Grace",
    Math: 92,
    Science: 45,
    English: 90,
  },
  {
    id: "S008",
    name: "Harry",
    Math: 81,
    Science: 79,
    English: 83,
  },
  {
    id: "S009",
    name: "Ivy",
    Math: 89,
    Science: 97,
    English: 90,
  },
  {
    id: "S010",
    name: "Jack",
    Math: 74,
    Science: 50,
    English: 76,
  },
];

const ResultsChart = () => {
  return (
    <div className="mx-6 my-12">
      <LineChart height={300} width={400} data={resultData}>
        <XAxis dataKey="name"></XAxis>
        <YAxis></YAxis>
        <Line dataKey="Math"></Line>
        <Line dataKey={"Science"} stroke="green"></Line>
        <Line dataKey={"English"} stroke="blue"></Line>
        <Tooltip></Tooltip>
      </LineChart>
    </div>
  );
};

export default ResultsChart;
