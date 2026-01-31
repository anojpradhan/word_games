import { useEffect, useState } from "react";

const KEYBOARD_ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
const MAX_ATTEMPTS = 5;

type LetterState = "correct" | "present" | "absent" | "";

const Games = () => {
  const [length, setLength] = useState(5);
  const [targetWord, setTargetWord] = useState("");
  const [loading, setLoading] = useState(false);

  const [grid, setGrid] = useState<string[][]>([]);
  const [colors, setColors] = useState<LetterState[][]>([]);
  const [currentRow, setCurrentRow] = useState(0);

  const [keyboardColors, setKeyboardColors] = useState<
    Record<string, LetterState>
  >({});

  const [won, setWon] = useState(false);
  const [lost, setLost] = useState(false);

  /* Initialize / Reset game */
  useEffect(() => {
    setGrid(Array.from({ length: MAX_ATTEMPTS }, () => Array(length).fill("")));
    setColors(
      Array.from({ length: MAX_ATTEMPTS }, () => Array(length).fill("")),
    );
    setCurrentRow(0);
    setWon(false);
    setLost(false);
    setKeyboardColors({});
    fetchWord(length);
  }, [length]);

  /* Fetch random word */
  const fetchWord = async (len: number) => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://random-word-api.herokuapp.com/word?length=${len}`,
      );
      const data = await res.json();
      setTargetWord(data[0].toUpperCase());
    } catch (e) {
      console.error("Failed to fetch word");
    } finally {
      setLoading(false);
    }
  };

  const addLetter = (char: string) => {
    if (won || lost) return;

    setGrid((prev) => {
      const row = [...prev[currentRow]];
      const idx = row.findIndex((l) => l === "");
      if (idx === -1) return prev;

      row[idx] = char;
      const copy = [...prev];
      copy[currentRow] = row;
      return copy;
    });
  };

  const removeLetter = () => {
    if (won || lost) return;

    setGrid((prev) => {
      const row = [...prev[currentRow]];
      const idx = [...row].reverse().findIndex((l) => l !== "");
      if (idx === -1) return prev;

      row[length - 1 - idx] = "";
      const copy = [...prev];
      copy[currentRow] = row;
      return copy;
    });
  };

  // check word 
  const evaluateGuess = (guess: string[]) => {
    const result: LetterState[] = Array(length).fill("absent");
    const wordArr = targetWord.split("");
    const used = Array(length).fill(false);

    // Green
    guess.forEach((char, i) => {
      if (char === wordArr[i]) {
        result[i] = "correct";
        used[i] = true;
      }
    });

    // Yellow
    guess.forEach((char, i) => {
      if (result[i] === "correct") return;

      const index = wordArr.findIndex((w, j) => w === char && !used[j]);

      if (index !== -1) {
        result[i] = "present";
        used[index] = true;
      }
    });

    return result;
  };

  const submitWord = () => {
    if (won || lost) return;

    const guess = grid[currentRow];
    if (guess.includes("")) return;

    const evaluation = evaluateGuess(guess);

    setColors((prev) => {
      const copy = [...prev];
      copy[currentRow] = evaluation;
      return copy;
    });

    setKeyboardColors((prev) => {
      const updated = { ...prev };
      guess.forEach((char, i) => {
        const state = evaluation[i];
        if (
          updated[char] === "correct" ||
          (updated[char] === "present" && state === "absent")
        ) {
          return;
        }
        updated[char] = state;
      });
      return updated;
    });

    if (guess.join("") === targetWord) {
      setWon(true);
      return;
    }

    if (currentRow === MAX_ATTEMPTS - 1) {
      setLost(true);
      return;
    }

    setCurrentRow((r) => r + 1);
  };

  /*For pysical keyboard */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (/^[a-zA-Z]$/.test(e.key)) addLetter(e.key.toUpperCase());
      if (e.key === "Backspace") removeLetter();
      if (e.key === "Enter") submitWord();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  const boxStyle = (state: LetterState) => {
    if (state === "correct") return "bg-green-600 border-green-600";
    if (state === "present")
      return "bg-yellow-500 border-yellow-500 text-black";
    if (state === "absent") return "bg-gray-700 border-gray-700";
    return "border-gray-600";
  };

  return (
    <main className="bg-black min-h-screen text-white px-4 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">Word Game</h1>

        {won && (
          <p className="text-green-400 text-2xl font-bold mb-4">
            Yeahhh you won
          </p>
        )}

        {lost && (
          <div className="mb-6">
            <p className="text-red-500 text-2xl font-bold">You lose</p>
            <p className="text-gray-300 mt-2">
              The word was{" "}
              <span className="font-bold text-white">{targetWord}</span>
            </p>
          </div>
        )}

        {loading && <p className="text-gray-400 mb-6">Loading word...</p>}

        {/* Difficulty */}
        <div className="flex justify-center gap-4 mb-10">
          {[5, 6, 7].map((n) => (
            <button
              key={n}
              onClick={() => setLength(n)}
              className={`px-4 py-2 rounded-lg border ${
                length === n
                  ? "bg-red-600 text-black border-red-600"
                  : "border-gray-600 hover:border-white"
              }`}
            >
              {n} Letters
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="flex flex-col gap-3 mb-12">
          {grid.map((row, r) => (
            <div key={r} className="flex justify-center gap-3">
              {row.map((char, i) => (
                <div
                  key={i}
                  className={`w-14 h-16 border-2 flex items-center justify-center text-3xl font-bold uppercase ${boxStyle(
                    colors[r][i],
                  )}`}
                >
                  {char}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Keyboard */}
        <div className="flex flex-col gap-2 items-center">
          {KEYBOARD_ROWS.map((row, i) => (
            <div key={i} className="flex gap-2">
              {row.split("").map((key) => {
                const state = keyboardColors[key];
                const color =
                  state === "correct"
                    ? "bg-green-600"
                    : state === "present"
                      ? "bg-yellow-500 text-black"
                      : state === "absent"
                        ? "bg-gray-700"
                        : "bg-white text-black";

                return (
                  <button
                    key={key}
                    onClick={() => addLetter(key)}
                    className={`w-10 h-12 font-bold rounded-lg ${color}`}
                  >
                    {key}
                  </button>
                );
              })}
            </div>
          ))}

          <div className="flex gap-4 mt-4">
            <button
              onClick={removeLetter}
              className="px-6 py-3 bg-gray-700 rounded-lg"
            >
              Back
            </button>
            <button
              onClick={submitWord}
              className="px-6 py-3 bg-red-600 text-black font-bold rounded-lg"
            >
              Enter
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Games;
