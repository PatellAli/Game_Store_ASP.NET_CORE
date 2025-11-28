import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
//import "./UpdateGameForm.css";

export const UpdateGameForm = () => {
  const { id } = useParams(); // get game id from URL
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    genre: "",
    price: "",
    releaseDate: "",
  });

  const [genreData, setGenreData] = useState([]);

  useEffect(() => {
    // Fetch genres
    const fetchGenres = async () => {
      try {
        const res = await axios.get("http://localhost:5074/genres");
        setGenreData(res.data);
      } catch (error) {
        console.error("Error fetching genres:", error);
      }
    };

    // Fetch game data by id
    const fetchGame = async () => {
      try {
        const res = await axios.get(`http://localhost:5074/games/${id}`);
        setFormData({
          name: res.data.name,
          genre: res.data.genreId.toString(), // select expects string
          price: res.data.price,
          releaseDate: res.data.releaseDate,
        });
      } catch (error) {
        console.error("Error fetching game:", error);
      }
    };

    fetchGenres();
    fetchGame();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      genreId: parseInt(formData.genre),
      price: parseFloat(formData.price),
      releaseDate: formData.releaseDate,
    };

    try {
      await axios.put(`http://localhost:5074/games/${id}`, payload, {
        headers: { "Content-Type": "application/json" },
      });
      alert("Game updated successfully!");
      navigate("/"); // go back to home or games list
    } catch (error) {
      console.error("Error updating game:", error);
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Genre:</label>
          <select
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            required
          >
            <option value="">Select genre</option>
            {genreData.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Price:</label>
          <input
            type="number"
            name="price"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Release Date:</label>
          <input
            type="date"
            name="releaseDate"
            value={formData.releaseDate}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Update Game</button>
      </form>
    </div>
  );
};
