import { useEffect, useState } from "react";
import "./NewGameForm.css";
import { Link } from "react-router-dom";
import axios from "axios";
export const NewGameForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    genre: "",
    price: "",
    releaseDate: "",
  });

  const [genreData, setGenreData] = useState([]);

  useEffect(() => {
    const fetchGenre = async () => {
      try {
        const res = await axios.get("http://localhost:5074/genres");
        setGenreData(res.data);
        console.log(genreData);
      } catch (error) {
        console.error("Error fetching games:", error);
      }
    };

    fetchGenre();
  }, []);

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
      ...formData,
      genreId: parseInt(formData.genre),
      price: parseFloat(formData.price),
      releaseDate: formData.releaseDate,
    };

    console.log(payload);

    try {
      const res = await axios.post("http://localhost:5074/games", payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Game added:", res.data);
      setFormData({ name: "", genre: "", price: "", releaseDate: "" });
    } catch (error) {
      console.error(error);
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

        <button type="submit">Add Game</button>
        <Link to="/">
          <button className="back">BAck</button>
        </Link>
      </form>
    </div>
  );
};
