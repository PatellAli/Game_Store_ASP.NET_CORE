import "./App.css";
import { Route, Router, Routes } from "react-router-dom";
import { GamesMain } from "./pages/GamesMain";
import { NewGameForm } from "./pages/NewGameForm";
import { UpdateGameForm } from "./pages/UpdateGameForm";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<GamesMain />} />
        <Route path="/create-game" element={<NewGameForm />} />
        <Route path="/update-game/:id" element={<UpdateGameForm />} />
      </Routes>
    </>
  );
}

export default App;
