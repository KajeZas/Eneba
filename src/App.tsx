import { Routes, Route } from "react-router-dom";
import Games from "./views/Games/Games";

function App() {
  return (
    <Routes>
      <Route path="/games" element={<Games />} />
    </Routes>
  );
}

export default App;
