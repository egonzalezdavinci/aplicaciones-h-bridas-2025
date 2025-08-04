import { useState, useEffect } from 'react';
import imageGame from '../assets/game_image.png';

function tableScoreGame({}){
    const [gamesTable, setGames] = useState([]);
    const [selectedYear, setSelectedYear] = useState(2024);
    const years = [2025, 2024, 2023, 2022, 2021];

    useEffect(() => {
    fetch(`http://localhost:2023/api/view/edition/games?edition=${selectedYear}`)
      .then((response) => response.json())
      .then((data) => setGames(data))
      .catch((error) => console.error("Error al obtener juegos:", error));
  }, [selectedYear]);

    useEffect(()=>{
        console.log("cambiar")
    },[gamesTable])

    return (
    <div>
      <div className='bg-logo'>
        <img src={imageGame} alt="imagen Game Jam" />
      </div>

      <div className="tab-container">
        {years.map((year) => (
          <button
            key={year}
            onClick={() => setSelectedYear(year)}
            className={`tab-button ${selectedYear === year ? 'active' : ''}`}>
            {year}
          </button>
        ))}
      </div>

    <table>
    <thead>
      <tr>
        <th></th>
        <th>Nombre</th>
        <th>Categoría</th>
        <th>Puntaje</th>
      </tr>
    </thead>
    <tbody>
        {gamesTable.map((gamesTable, index) => <tr key={index}><th><img src={`http://localhost:2023${gamesTable.image}`} alt={`${gamesTable.name}`} height="20px" /></th><td>{gamesTable.name}</td><td>{gamesTable.genre}</td><td>{gamesTable.puntaje}</td></tr>)}
    </tbody>
  </table>
    </div>
    )
}

export default tableScoreGame;