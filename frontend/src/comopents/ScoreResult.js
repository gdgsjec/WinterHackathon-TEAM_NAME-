import React from "react";

function ScoreResult({ result }) {
  return (
    <div className="result">
      <h2>Trust Score: {result.trust_score}</h2>
      <h3>{result.decision}</h3>

      <ul>
        <li>Average Balance: ₹{result.metrics.average_balance}</li>
        <li>Total Income: ₹{result.metrics.total_income}</li>
        <li>Overdrafts: {result.metrics.overdrafts}</li>
      </ul>
    </div>
  );
}

export default ScoreResult;
