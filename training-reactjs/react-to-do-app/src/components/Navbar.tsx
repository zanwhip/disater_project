import { FaSearch, FaBell, FaCalendarAlt } from "react-icons/fa";

const Navbar = () => {
  const currentDate = new Date().toLocaleDateString("en-GB");

  return (
    <div className="bg-white shadow-md px-6 py-4 rounded-b-xl flex justify-between items-center sticky top-0 z-40">
      <h1 className="text-xl md:text-2xl font-semibold whitespace-nowrap">
        <span className="text-[#FF5A5F]">TODO</span>APP
      </h1>

      <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-lg w-1/3">
        <FaSearch className="text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search your task here..."
          className="bg-transparent outline-none w-full"
        />
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <FaSearch className="text-gray-500 cursor-pointer md:hidden" />
        <FaBell className="text-gray-500 cursor-pointer" />
        <FaCalendarAlt className="text-gray-500 cursor-pointer hidden sm:inline" />
        <span className="text-sm font-medium hidden sm:inline">
          {currentDate}
        </span>

        <div className="flex items-center -space-x-2">
          {["1", "2", "3"].map((id) => (
            <img
              key={id}
              src={`https://i.pravatar.cc/150?img=${id}`}
              className="w-7 h-7 md:w-8 md:h-8 rounded-full border-2 border-white"
              alt={`Avatar ${id}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
