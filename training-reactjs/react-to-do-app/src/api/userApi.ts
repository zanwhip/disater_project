export const fetchCoWorkers = async () => {
  try {
    const response = await fetch("https://randomuser.me/api/?results=16");
    if (!response.ok) {
      throw new Error("Failed to fetch coworkers");
    }
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching coworkers:", error);
    throw error; 
  }
};
