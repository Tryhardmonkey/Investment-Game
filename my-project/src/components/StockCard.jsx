import TeamBar from "./Teambar";

export default function StockCard({ stock, teams, onInvest, pendingInvestments }) {
  return (
    <div className="bg-slate-800 text-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-xl font-bold text-yellow-400 mb-2">
        Stock {stock.name}
      </h2>
      <p className="mb-6 text-sm text-gray-300">
        Success: <b>{stock.success}%</b> → x{stock.multiplier} return <br />
        Failure: <b>-{stock.loss * 100}%</b>
      </p>

      <div className="space-y-4">
        {teams.map((team, tIndex) => (
          <TeamBar
            key={tIndex}
            team={team}
            stock={stock}
            teamIndex={tIndex}
            onInvest={onInvest}
            pendingInvestments={pendingInvestments}
          />
        ))}
      </div>
    </div>
  );
}
