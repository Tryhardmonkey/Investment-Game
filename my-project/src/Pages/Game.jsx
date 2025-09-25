import { useState } from "react";
import StockCard from "../components/StockCard";
import RoundResults from "../components/RoundResults"; // import here

export default function Game() {
  const [teams, setTeams] = useState([
    { name: "A", balance: 5000 },
    { name: "B", balance: 5000 },
    { name: "C", balance: 5000 },
    { name: "D", balance: 5000 },
  ]);

  const stocks = [
    { name: "1", success: 50, multiplier: 1.5, loss: 0.25 },
    { name: "2", success: 30, multiplier: 2, loss: 0.5 },
    { name: "3", success: 20, multiplier: 3, loss: 0.7 },
    { name: "4", success: 10, multiplier: 5, loss: 0.8 },
    { name: "5", success: 5, multiplier: 10, loss: 0.9 },
    { name: "6", success: 1, multiplier: 100, loss: 1 },
  ];

  const [pendingInvestments, setPendingInvestments] = useState([]);
  const [roundResults, setRoundResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const handleInvest = (stock, amount, teamIndex, resetAmount) => {
    if (amount === 0) {
      alert("⚠️ Please invest some amount!");
      return;
    }
    if (amount > teams[teamIndex].balance) {
      alert("⚠️ Not enough balance!");
      return;
    }

    setTeams((prev) => {
      const newTeams = [...prev];
      newTeams[teamIndex].balance -= amount;
      return newTeams;
    });

    setPendingInvestments((prev) => [
      ...prev,
      { stockName: stock.name, amount, teamIndex },
    ]);

    resetAmount(0);
  };

  const [countdown, setCountdown] = useState(0); // seconds remaining

    const runRound = () => {
    const newTeams = [...teams];
    const stockResults = {};

    // Process investments immediately (update balances)
    pendingInvestments.forEach(({ stockName, amount, teamIndex }) => {
        const stock = stocks.find((s) => s.name === stockName);
        const roll = Math.random() * 100;

        if (roll <= stock.success) {
        newTeams[teamIndex].balance += amount * stock.multiplier;
        stockResults[stockName] = "Success";
        } else {
        newTeams[teamIndex].balance += amount * (1 - stock.loss);
        stockResults[stockName] = "Failure";
        }
    });

    // Sort teams for leaderboard
    const leaderboard = [...newTeams].sort((a, b) => b.balance - a.balance);

    // Update state
    setTeams(newTeams);
    setPendingInvestments([]);

    // ⬅️ Pass structured results instead of flat summary
    setRoundResults({
        leaderboard,
        stockResults,
    });

    // Countdown before reveal
    setCountdown(10); // 5 sec countdown
    const timer = setInterval(() => {
        setCountdown((prev) => {
        if (prev <= 1) {
            clearInterval(timer);
            setShowResults(true); // show results modal
            return 0;
        }
        return prev - 1;
        });
    }, 1000);
    };




  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 p-10 text-white">
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 drop-shadow-lg">
          E-Quisition
        </h1>
        <p className="text-gray-400 mt-2 text-lg">💹 Team Investment Game</p>
      </header>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-center">🏆 Leaderboard</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {teams.map((team, index) => (
            <div
              key={index}
              className="bg-slate-900 p-4 rounded-xl shadow-md text-center"
            >
              <h3 className="text-lg font-semibold text-yellow-300">
                Team {team.name}
              </h3>
              <p className="mt-2 text-xl font-bold">₹{team.balance}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {stocks.map((s, i) => (
          <StockCard
            key={i}
            stock={s}
            teams={teams}
            onInvest={handleInvest}
            pendingInvestments={pendingInvestments}
          />
        ))}
      </div>

      <div className="text-center mt-10">
        <button
          onClick={runRound}
          disabled={pendingInvestments.length === 0}
          className={`px-6 py-3 rounded-xl font-bold text-lg transition ${
            pendingInvestments.length === 0
              ? "bg-gray-600 cursor-not-allowed text-gray-300"
              : "bg-yellow-400 hover:bg-yellow-300 text-black"
          }`}
        >
          Run Round
        </button>
      </div>

      {countdown > 0 && (
  <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
    <div className="bg-white text-black p-8 rounded-2xl shadow-2xl text-center">
      <h2 className="text-3xl font-bold mb-4">⏳ Calculating Results...</h2>
      <p className="text-2xl">{countdown}</p>
    </div>
  </div>
)}


      {showResults && (
        <RoundResults
          results={roundResults}
          onClose={() => setShowResults(false)}
        />
      )}
    </div>
  );
}
