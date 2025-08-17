type CoWorker = {
  name: { first: string; last: string };
  email: string;
  phone: string;
  location: { country: string };
  picture: { large: string };
};

const CoWorkerCard = ({ coworker }: { coworker: CoWorker }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex items-center gap-4">
      <img
        src={coworker.picture.large}
        alt="Avatar"
        className="w-16 h-16 rounded-full object-cover"
      />
      <div className="text-sm text-gray-700 space-y-1">
        <p className="font-semibold">
          {coworker.name.first} {coworker.name.last}
        </p>
        <p>Email: {coworker.email}</p>
        <p>Phone: {coworker.phone}</p>
        <p>Country: {coworker.location.country}</p>
      </div>
    </div>
  );
};

export default CoWorkerCard;
