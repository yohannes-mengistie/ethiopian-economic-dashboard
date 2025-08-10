
import { YearValue } from "@/types";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Legend,
} from "recharts";

interface Props {
  title: string;
  data: YearValue[];
  type: "line" | "bar";
}
function ChartCard({ title, data, type }: Props) {
  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="font-bold mb-2">{title}</h3>
      {type === "line" ? (
        <LineChart width={400} height={250} data={data}>
          <Line type="monotone" dataKey="value" stroke="#8884d8" />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
        </LineChart>
      ) : (
        <BarChart width={400} height={250} data={data}>
          <Bar dataKey="value" fill="#82ca9d" />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Legend />
        </BarChart>
      )}
    </div>
  );
}

export default ChartCard;
