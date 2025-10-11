import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface PerformanceChartProps {
  interviews: Interview[];
}

const PerformanceChart = ({ interviews }: PerformanceChartProps) => {
  // Process data for the chart
  const sortedInterviews = [...interviews].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  const data = {
    labels: sortedInterviews.map((interview) =>
      new Date(interview.createdAt).toLocaleDateString()
    ),
    datasets: [
      {
        label: "Interview Score",
        data: sortedInterviews.map((interview) => interview.totalScore || 0),
        borderColor: "#00FFB2",
        backgroundColor: "rgba(0, 255, 178, 0.1)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(20, 27, 45, 0.9)",
        titleColor: "#fff",
        bodyColor: "#00FFB2",
        borderColor: "rgba(255, 255, 255, 0.1)",
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
        ticks: {
          color: "#B8C7E0",
        },
      },
      x: {
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
        ticks: {
          color: "#B8C7E0",
        },
      },
    },
  };

  return (
    <div className="w-full h-[300px]">
      <Line data={data} options={options} />
    </div>
  );
};

export default PerformanceChart;