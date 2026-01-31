import { NavLink } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-bold">My Logo</h2>
          <p className="text-gray-400 mt-3">
            Clean, minimal browser games. No noise. Just play.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Navigation</h3>
          <ul className="space-y-2 text-gray-400">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/games">Games</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Status</h3>
          <p className="text-gray-400">
            Built with React + Tailwind <br />© 2026 All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
