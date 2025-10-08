import React, { use } from "react";
import { Bar, BarChart, Tooltip, XAxis, YAxis } from "recharts";

const MarksChart = ({ marksPromise }) => {
  const response = use(marksPromise);
  const marksData = response.data;

  //   console.log(marksData);

  // data processing for the chart
  const marksChartData = marksData.map((studentData) => {
    const student = {
      id: studentData.student_id,
      name: studentData.name,
      physics: studentData.marks.physics,
      chemistry: studentData.marks.chemistry,
      math: studentData.marks.math,
    };
    const avg = (student.chemistry + student.math + student.physics) / 3;
    student.avg = avg.toFixed(2);
    return student;
  });
  console.log(marksChartData);
  return (
    <div className="mx-6 my-12">
      <BarChart width={500} height={300} data={marksChartData}>
        <XAxis dataKey="name"></XAxis>
        <YAxis></YAxis>
        <Bar dataKey="physics" fill="blue"></Bar>
        <Bar dataKey="chemistry" fill="green"></Bar>
        <Bar dataKey="math" fill="green"></Bar>
        <Tooltip></Tooltip>
      </BarChart>
    </div>
  );
};

export default MarksChart;
