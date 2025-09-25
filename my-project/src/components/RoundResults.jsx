import { useEffect, useState } from "react";

export default function RoundResults({ results, onClose }) {
  const [revealStage, setRevealStage] = useState(0);

  useEffect(() => {
    if (!results) return;

    // reveal 3rd → 2nd → Winner step by step
    let stage = 0;
    const timer = setInterval(() => {
      stage++;
      setRevealStage(stage);
      if (stage > 3) clearInterval(timer);
    }, 2000); // 2 sec gap between reveals

    return () => clearInterval(timer);
  }, [results]);

  if (!results) return null;

  const { leaderboard, stockResults } = results;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex flex-col items-center justify-center text-white z-50 p-6">
      <h2 className="text-3xl font-bold mb-6 text-yellow-400">📊 Round Results</h2>

      {/* Team Rankings */}
      <div className="space-y-4 text-center">
        {revealStage >= 1 && (
          <p className="text-xl text-gray-300">
            🥉 3rd: Team {leaderboard[2].name} — ₹{leaderboard[2].balance}
          </p>
        )}
        {revealStage >= 2 && (
          <p className="text-2xl text-gray-200">
            🥈 2nd: Team {leaderboard[1].name} — ₹{leaderboard[1].balance}
          </p>
        )}
        {revealStage >= 3 && (
          <p className="text-4xl font-extrabold text-yellow-400">
            🏆 Winner: Team {leaderboard[0].name} — ₹{leaderboard[0].balance}
          </p>
        )}
        {revealStage >= 4 && (
          <p className="text-lg text-red-300">
             4th: Team {leaderboard[3].name} — ₹{leaderboard[3].balance}
          </p>
        )}
      </div>

      {/* Stock Results */}
      {revealStage >= 4 && (
        <div className="mt-6">
          <h3 className="text-xl font-semibold text-yellow-300 mb-2">Stock Outcomes</h3>
          <ul className="space-y-1 text-gray-200">
            {Object.keys(stockResults).map((stock, idx) => (
              <li key={idx}>
                Stock {stock}:{" "}
                {stockResults[stock] === "Success" ? " Success" : " Failure"}
              </li>
            ))}
          </ul>
        </div>
      )}

      {revealStage >= 4 && (
        <button
          onClick={onClose}
          className="mt-8 bg-yellow-400 text-black px-6 py-2 rounded-lg font-bold hover:bg-yellow-300"
        >
          Close
        </button>
      )}
    </div>
  );
}
