import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <ul className="flex">
      <li>
        <NavLink
          end
          to="/trending"
          className={({ isActive }) =>
            `px-4 py-1.5 border-gh-border border border-r-0 rounded-l-md  text-sm font-medium ${
              isActive ? "bg-gh-light-blue text-white" : "text-gh-gray-500"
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
            `px-4 py-1.5 border-gh-border border border-l-0 rounded-r-md  text-sm font-medium ${
              isActive ? "bg-gh-light-blue text-white" : "text-gh-gray-500"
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
