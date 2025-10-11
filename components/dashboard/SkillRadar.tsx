import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface SkillRadarProps {
  interviews: Interview[];
}

const SkillRadar = ({ interviews }: SkillRadarProps) => {
  // Calculate average scores for each skill category
  const skillCategories = [
    "Communication",
    "Technical Knowledge",
    "Problem Solving",
    "Cultural Fit",
    "Confidence",
  ];

  const averageScores = skillCategories.map((category) => {
    const scores = interviews
      .map((interview) => interview.categoryScores?.[category.toLowerCase()] || 0)
      .filter((score) => score > 0);
    return scores.length
      ? scores.reduce((acc, score) => acc + score, 0) / scores.length
      : 0;
  });

  const data = {
    labels: skillCategories,
    datasets: [
      {
        label: "Skill Proficiency",
        data: averageScores,
        backgroundColor: "rgba(110, 74, 255, 0.2)",
        borderColor: "#6E4AFF",
        borderWidth: 2,
        pointBackgroundColor: "#00FFB2",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "#00FFB2",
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
      r: {
        beginAtZero: true,
        max: 100,
        ticks: {
          color: "#B8C7E0",
          backdropColor: "transparent",
        },
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
        angleLines: {
          color: "rgba(255, 255, 255, 0.1)",
        },
        pointLabels: {
          color: "#fff",
        },
      },
    },
  };

  return (
    <div className="w-full h-[300px]">
      <Radar data={data} options={options} />
    </div>
  );
};

export default SkillRadar;