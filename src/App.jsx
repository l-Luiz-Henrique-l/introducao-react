import "./App.css";
import { useEffect, useState } from "react";
import Card from "./components/Card";
import SearchBar from "./components/SearchBar";
import { Link } from "react-router-dom";

const App = () => {
  const [cars, setCars] = useState([]);
  const [allCars, setAllCars] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/anuncios")
      .then(res => res.json())
      .then(data => {
        setCars(data);
        setAllCars(data);
      });
  }, []);

  const handleSearch = (query) => {
    if (query === "") {
      setCars(allCars);
      return;
    }

    setCars(
      allCars.filter(car =>
        car.model.toLowerCase().includes(query.toLowerCase())
      )
    );
  };

  return (
    <>
      <h1>Anúncios Recentes</h1>

      {/* botão para cadastro */}
      <Link to="/novo">Cadastrar anúncio</Link>

      <SearchBar handleSearch={handleSearch} />

      <div className="cards">
        {cars.map(car => (
          <Card key={car.id} car={car} />
        ))}
      </div>
    </>
  );
};

export default App;