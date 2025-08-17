import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
        Danh sách công việc
      </NavLink>
      <NavLink to="/create" className={({ isActive }) => (isActive ? 'active' : '')}>
        Tạo công việc
      </NavLink>
    </nav>
  );
}

export default Navbar;