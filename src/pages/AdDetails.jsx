import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function AdDetails() {
  const { id } = useParams();
  const [car, setCar] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/anuncios/${id}`)
      .then(res => res.json())
      .then(data => setCar(data));
  }, [id]);

  if (!car) return <p>Carregando...</p>;

  return (
    <div>
      <h2>{car.brand} {car.model}</h2>

      {car.imagem && (
        <img src={car.imagem} width="300" />
      )}

      <p><strong>Categoria:</strong> {car.category}</p>
      <p><strong>Ano:</strong> {car.year}</p>
      <p><strong>KM:</strong> {car.km}</p>
      <p><strong>Preço:</strong> R$ {car.price}</p>

      <h3>Contato</h3>
      <p>{car.contato?.nome}</p>
      <p>{car.contato?.telefone}</p>
      <p>{car.contato?.email}</p>
    </div>
  );
}