import { NavLink } from "react-router";

const Home = () => {
  return (
    <main className="bg-black text-white">
      <section className="max-w-7xl mx-auto px-4 py-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Simple Games.
            <span className="block text-red-500">Pure Focus.</span>
          </h1>

          <p className="mt-6 text-lg text-gray-300">
            Wordle, Hangman and more. Designed with minimal UI, fast gameplay
            and zero distractions.
          </p>

          <NavLink
            to="/games"
            className="inline-block mt-8 px-8 py-4 bg-red-600 hover:bg-red-700 text-black font-bold rounded-xl transition"
          >
            Play Games
          </NavLink>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1611605698335-8b1569810432"
            alt="game preview"
            className="rounded-2xl grayscale border border-gray-800"
          />
        </div>
      </section>
    </main>
  );
};

export default Home;
