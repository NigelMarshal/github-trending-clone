import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <ul className="flex">
      <li>
        <NavLink
          end
          to="/trending"
          className={({ isActive }) =>
            `px-4 py-1.5 border-gh-border text-gh-gray-500 border border-r-0 rounded-l-md  text-sm font-medium ${
              isActive ? "bg-gh-light-blue" : ""
            }`
          }
        >
          Repositories
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/developers"
          className={({ isActive }) =>
            `px-4 py-1.5 border-gh-border text-gh-gray-500 border border-l-0 rounded-r-md  text-sm font-medium ${
              isActive ? "bg-gh-light-blue" : ""
            }`
          }
        >
          Developers
        </NavLink>
      </li>
    </ul>
  );
};

export default Navbar;
