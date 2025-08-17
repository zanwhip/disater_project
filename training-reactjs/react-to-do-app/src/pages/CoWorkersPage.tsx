import { useEffect, useState } from "react";
import CoWorkerCard from "../components/CoWorkerCard";
import { fetchCoWorkers } from "../api/userApi";

const CoWorkersPage = () => {
  const [coWorkers, setCoWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchCoWorkers();
        setCoWorkers(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-700">Team Members</h1>
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {coWorkers.map((person, index) => (
            <CoWorkerCard key={index} coworker={person} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CoWorkersPage;
