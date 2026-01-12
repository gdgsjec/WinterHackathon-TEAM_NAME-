import React, { useState } from "react";
import FileUpload from "./components/FileUpload";
import ScoreResult from "./components/ScoreResult";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="app">
      <h1>Loan Trust Score Analyzer</h1>
      <FileUpload setResult={setResult} />
      {result && <ScoreResult result={result} />}
    </div>
  );
}

export default App;
