import { useState } from "react";

export default function TeamBar({ team, stock, teamIndex, onInvest, pendingInvestments }) {
  const [amount, setAmount] = useState(0);

  const increase = () => {
    if (amount + 500 <= team.balance) setAmount(amount + 500);
  };
  const decrease = () => {
    if (amount - 500 >= 0) setAmount(amount - 500);
  };

  // find this team's pending investment for this stock
  const teamInvestment = pendingInvestments.find(
    (inv) => inv.stockName === stock.name && inv.teamIndex === teamIndex
  );

  return (
    <div className="bg-slate-700 p-4 rounded-xl flex items-center justify-between">
      <span className="font-semibold text-yellow-300">{team.name}</span>

      <div className="flex items-center gap-3">
        <button
          onClick={decrease}
          className="px-3 py-1 bg-red-500 rounded-lg hover:bg-red-600 text-lg"
        >
          -
        </button>
        <input
          type="number"
          value={amount}
          readOnly
          className="w-24 text-center text-white rounded-md p-2"
        />
        <button
          onClick={increase}
          className="px-3 py-1 bg-green-500 rounded-lg hover:bg-green-600 text-lg"
        >
          +
        </button>
      </div>

      <button
        onClick={() => onInvest(stock, amount, teamIndex, setAmount)}
        className="bg-yellow-400 text-black font-semibold px-4 py-1 rounded-lg hover:bg-yellow-300"
      >
        Invest
      </button>

      {teamInvestment && (
        <span className="ml-4 text-sm text-gray-300">
          Invested: ₹{teamInvestment.amount}
        </span>
      )}
    </div>
  );
}
