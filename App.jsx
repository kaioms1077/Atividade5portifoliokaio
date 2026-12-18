// Aluno: Kaio Moraes Silva
// Semana EaD 18 - useEffect - Exercicio 5 (API IBGE)

import { useEffect, useState } from "react";

export default function EstadosIBGE() {
  const [estados, setEstados] = useState([]);

  useEffect(() => {
    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados")
      .then((res) => res.json())
      .then((data) => setEstados(data));
  }, []);

  return (
    <ul>
      {estados.map((estado) => (
        <li key={estado.id}>
          {estado.nome} ({estado.sigla})
        </li>
      ))}
    </ul>
  );
}
