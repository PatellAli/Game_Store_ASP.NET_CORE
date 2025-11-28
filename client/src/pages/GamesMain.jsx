import React, { useState } from "react";
import "./GamesMain.css";
import axios from "axios";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export const GamesMain = () => {
  const [gamesData, setGamesData] = useState([]);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const res = await axios.get("http://localhost:5074/games");
        setGamesData(res.data);
        console.log(gamesData);
        // <-- Set array of games
      } catch (error) {
        console.error("Error fetching games:", error);
      }
    };

    fetchGames();
  }, []);

  async function DeleteGame(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this game?"
    );
    if (!confirmDelete) return;

    try {
      const response = await axios.delete(`http://localhost:5074/games/${id}`);

      if (response.status === 200 || response.status === 204) {
        alert("Game deleted successfully!");
        window.location.reload(); // or update state
      } else {
        alert("Failed to delete the game. Please try again.");
      }
    } catch (error) {
      console.error("Delete error:", error);

      if (error.response) {
        // Server responded with status code outside 2xx
        alert(
          `Error: ${error.response.data?.message || "Server error occurred"}`
        );
      } else if (error.request) {
        // Request sent but no response
        alert("No response from server. Check backend.");
      } else {
        alert("Unexpected error occurred.");
      }
    }
  }
  return (
    <>
      <div className="page-container">
        <table>
          <thead>
            <tr>
              <td>Id</td>
              <td>Name</td>
              <td>Genre</td>
              <td>Price</td>
              <td>Release-Date</td>
              <td></td>
            </tr>
          </thead>
          <tbody>
            {gamesData.map((game) => (
              <tr key={game.id}>
                <td>{game.id}</td>
                <td>{game.name}</td>
                <td>{game.genre}</td>
                <td>{game.price}</td>
                <td>{game.releaseDate}</td>
                <td>
                  <div className="actions">
                    <Link to={`/update-game/${game.id}`}>
                      <button className="edit-btn">Edit</button>
                    </Link>
                    <button
                      className="delete-btn"
                      onClick={() => DeleteGame(game.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Link to="/create-game">
          <button>New Game</button>
        </Link>
      </div>
    </>
  );
};
