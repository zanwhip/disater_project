import { useLocation, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaTasks,
  FaCog,
  FaUserCircle,
  FaSignOutAlt,
  FaUsers,
} from "react-icons/fa";
import { AVATAR_URL } from "../constant/url";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/" },
    { name: "My Task", icon: <FaTasks />, path: "/my-task" },
    { name: "Co-workers", icon: <FaUsers />, path: "/colleagues" },
    { name: "Settings", icon: <FaCog />, path: "/settings" },
    { name: "Account", icon: <FaUserCircle />, path: "/account" },
  ];

  const renderMenuItems = (showLabel: boolean) =>
    menuItems.map(({ name, icon, path }) => {
      const isActive = location.pathname === path;
      return (
        <div
          key={name}
          onClick={() => navigate(path)}
          className={`px-4 py-2 rounded-lg font-medium transition flex items-center gap-3 cursor-pointer
            ${
              isActive
                ? "bg-white text-[#FF5A5F] hover:bg-white/90"
                : "text-white hover:bg-white/10"
            }`}
        >
          <span className="text-xl">{icon}</span>
          {showLabel && name}
        </div>
      );
    });

  return (
    <>
      {/* Sidebar on Desktop */}
      <div className="hidden md:flex w-80 text-white flex-col h-full bg-[#FF5A5F] shadow-lg rounded-tr-2xl rounded-br-2xl">
        <div className="pt-12 pb-3 text-center flex flex-col gap-2">
          <div className="flex justify-center items-center">
            <img
              src={AVATAR_URL}
              alt="Avatar"
              className="w-20 h-20 rounded-full border-4 border-white"
            />
          </div>
          <h2 className="font-bold text-lg">Hi there!</h2>
          <p className="text-sm text-white/80">email@gmail.com</p>
        </div>

        <nav className="flex flex-col gap-1 w-full px-4 flex-grow">
          {renderMenuItems(true)}
        </nav>

        <div
          className="flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 cursor-pointer rounded-lg h-11 gap-2 mb-3 mx-4"
          onClick={() => alert("Logging out...")}
        >
          <FaSignOutAlt className="text-xl" />
          Logout
        </div>
      </div>

      {/* Bottom navbar on Mobile */}
      <div className="md:hidden px-4 fixed bottom-0 left-0 right-0 bg-[#FF5A5F] flex justify-around items-center h-14 text-white shadow-inner z-50 ">
        {menuItems.map(({ name, icon, path }) => {
          const isActive = location.pathname === path;
          return (
            <div
              key={name}
              onClick={() => navigate(path)}
              className={`flex justify-center items-center text-xl flex-1 text-center  py-2 ${
                isActive ? "text-yellow-300" : "text-white"
              }`}
            >
              {icon}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Sidebar;
