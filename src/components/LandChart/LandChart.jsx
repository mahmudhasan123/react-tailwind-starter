import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  {
    id: 1,
    location: "Greenfield, TX",
    areaSqM: 1500,
    priceUSD: 120000,
    type: "Residential",
    available: true,
    dateListed: "2025-09-10",
  },
  {
    id: 2,
    location: "Oakridge, CA",
    areaSqM: 2500,
    priceUSD: 220000,
    type: "Commercial",
    available: false,
    dateListed: "2025-08-15",
  },
  {
    id: 3,
    location: "Sunnydale, FL",
    areaSqM: 1800,
    priceUSD: 175000,
    type: "Residential",
    available: true,
    dateListed: "2025-09-25",
  },
  {
    id: 4,
    location: "Hillcrest, CO",
    areaSqM: 3200,
    priceUSD: 290000,
    type: "Agricultural",
    available: true,
    dateListed: "2025-09-01",
  },
  {
    id: 5,
    location: "Riverbend, WA",
    areaSqM: 2100,
    priceUSD: 190000,
    type: "Industrial",
    available: false,
    dateListed: "2025-07-20",
  },
  {
    id: 6,
    location: "Maplewood, OR",
    areaSqM: 1700,
    priceUSD: 160000,
    type: "Residential",
    available: true,
    dateListed: "2025-09-12",
  },
  {
    id: 7,
    location: "Lakeside, MI",
    areaSqM: 3000,
    priceUSD: 275000,
    type: "Recreational",
    available: true,
    dateListed: "2025-09-28",
  },
  {
    id: 8,
    location: "Cedar Hill, NY",
    areaSqM: 1400,
    priceUSD: 130000,
    type: "Residential",
    available: false,
    dateListed: "2025-08-30",
  },
  {
    id: 9,
    location: "Pine Valley, AZ",
    areaSqM: 3600,
    priceUSD: 310000,
    type: "Agricultural",
    available: true,
    dateListed: "2025-09-18",
  },
  {
    id: 10,
    location: "Brookstone, GA",
    areaSqM: 2000,
    priceUSD: 180000,
    type: "Residential",
    available: true,
    dateListed: "2025-10-01",
  },
];

const LandChart = () => {
  return (
    <div className="mx-6 my-12">
      <AreaChart
        width={400}
        height={300}
        data={data}
        margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 0,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="dateListed" />
        <YAxis />
        <Tooltip />
        <Area
          type="monotone"
          dataKey="areaSqM"
          stackId="1"
          stroke="#8884d8"
          fill="#8884d8"
        />
        <Area
          type="monotone"
          dataKey="type"
          stackId="1"
          stroke="#82ca9d"
          fill="#82ca9d"
        />
        {/* <Area
          type="monotone"
          dataKey="type"
          stackId="1"
          stroke="#ffc658"
          fill="#ffc658"
        /> */}
      </AreaChart>
    </div>
  );
};

export default LandChart;
