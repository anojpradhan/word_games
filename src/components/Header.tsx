import { Menu, Minus, Plus, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [gamesOpen, setGamesOpen] = useState(false);

  const games = ["HangMan", "Wordly", "WordGuess", "Jumbled_World"];
  return (
    <header className="w-full border-b bg-black sticky top-0 z-10 text-white px-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto py-8">
        <NavLink to={"/"} className="text-3xl font-bold cursor-pointer">
          My Logo
        </NavLink>
        <ul className="hidden md:flex items-center gap-10 text-2xl font-semibold">
          <NavLink
            to={"/"}
            className="relative after:content-[' '] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-white after:transition-all after:duration-300 after:w-0 hover:after:w-full"
          >
            Home
          </NavLink>
          <div className="relative group">
            <span className="cursor-pointer flex gap-1 items-center">
              Games
              <span className="text-xs">▾</span>
            </span>
            <div className="py-4 absolute left-0 top-full flex flex-col w-44 text-lg rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible bg-black">
              {games.map((game, index) => (
                <NavLink
                  to={"/"}
                  key={index}
                  className="px-4 py-2 hover:bg-gray-200 shadow-xl hover:text-black"
                >
                  {game}
                </NavLink>
              ))}
            </div>
          </div>
          <NavLink
            to={"/"}
            className="relative after:content-[' '] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-white after:transition-all after:duration-300 after:w-0 hover:after:w-full"
          >
            About Us
          </NavLink>
          <NavLink
            to={"/"}
            className="relative after:content-[' '] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-white after:transition-all after:duration-300 after:w-0 hover:after:w-full"
          >
            Contact
          </NavLink>
        </ul>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <ul className="md:hidden px-4 flex flex-col gap-3 text-sm font-medium pb-4">
          <NavLink to={"/"}>Home</NavLink>
          <div>
            <button
              onClick={() => setGamesOpen(!gamesOpen)}
              className="flex justify-between w-full"
            >
              Games
              <span>
                {gamesOpen ? <Minus size={22} /> : <Plus size={22} />}
              </span>
            </button>

            {gamesOpen && (
              <ul className="mt-2 ml-4 flex flex-col gap-2 text-gray-200">
                {games.map((game, index) => (
                  <li key={index}>{game}</li>
                ))}
              </ul>
            )}
          </div>
          <NavLink to={"/"}>About Us</NavLink>
          <NavLink to={"/"}>Contact</NavLink>
        </ul>
      )}
    </header>
  );
};

export default Header;
