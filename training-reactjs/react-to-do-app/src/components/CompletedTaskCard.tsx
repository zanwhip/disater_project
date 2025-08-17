

type CompletedTaskCardProps = {
  title: string;
  desc: string;
  completedAgo: string;
  image: string;
  onDelete?: () => void;
};

const CompletedTaskCard = ({ title, desc, completedAgo, image }: CompletedTaskCardProps) => {

  return (
    <div className="bg-white rounded-xl shadow p-4 flex gap-4">
      <div className="flex-1">
        <h4 className="font-semibold text-md">{title}</h4>
        <p className="text-sm text-gray-600 line-clamp-3">{desc}</p>
        <p className="text-sm mt-2 text-green-600 font-medium">Status: Completed</p>
        <p className="text-xs text-gray-400">Completed: {completedAgo}</p>
      </div>
      <div className="flex items-center gap-2">
        <img src={image} alt="done" className="w-20 h-20 object-cover rounded-lg" />
       
      </div>
    </div>
  );
};

export default CompletedTaskCard;