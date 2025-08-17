import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

type TaskStatusChartProps = {
  count: number;
  total: number;
  color: string;
  label: string;
};

const TaskStatusChart = ({ count, total, color, label }: TaskStatusChartProps) => {
  const percentage = total === 0 ? 0 : Math.round((count / total) * 100);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="w-20 h-20 mb-2">
        <CircularProgressbar
          value={percentage}
          text={`${percentage}%`}
          strokeWidth={10}
          styles={buildStyles({
            textSize: "20px",
            textColor: "#111827",
            pathColor: color,
            trailColor: "#E5E7EB", 
          })}
        />
      </div>
      <div className="flex items-center gap-2 text-sm text-gray-700 font-bold">
        <span
          className="w-2 h-2 rounded-full inline-block"
          style={{ backgroundColor: color }}
        />
        <span>{label}</span>
      </div>
    </div>
  );
};

export default TaskStatusChart;
