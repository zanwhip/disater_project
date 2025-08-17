export type Task = {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  priority: "Extreme" | "High" | "Medium" | "Low";
  status: "Completed" | "In Progress" | "Not Started";
  deadline: string;
  deadlineForSubmission: string;
  additionalNotes: string[];
  image?: string;
};
