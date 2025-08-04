import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function createVoto(){
    const [gamesTable, setGames] = useState([]);
    const [votesStatus, setVotesStatus] = useState({});
    const judgeId = localStorage.getItem('id');
    console.log(judgeId);

    useEffect(() => {

  const gamesPromise = fetch("http://localhost:2023/api/view/games")
    .then((res) => res.json());

  const votesPromise = fetch(`http://localhost:2023/api/vote/${judgeId}/games/`,{
            method: 'GET',
            headers: { 'auth-token': localStorage.getItem('token')}
    }).then((res) => {
      if (!res.ok) {
        throw new Error("No autorizado o error en la API de votos");
      }
      return res.json();
    });

  Promise.all([gamesPromise, votesPromise])
    .then(([gamesData, votesData]) => {
      console.log("Votes response:", votesData);

      const votedGameIds = Array.isArray(votesData)
        ? votesData.map((vote) => vote.game_id)
        : [];

      setGames(gamesData);
      setVotesStatus(votedGameIds);
    })
    .catch((error) => {
      console.error("Error al obtener datos:", error);
    });
}, []);

    useEffect(()=>{
        console.log("cambiar")
    },[gamesTable])

    return(
        <div className="contentDiv">
        <h1>Todos los juegos</h1>
        <table>
            <thead>
            <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Puntaje</th>
                <th>Edición</th>
                <th></th>
            </tr>
            </thead>
            <tbody>
    {gamesTable.map((game, index) => (
        <tr key={index}>
            <td>{game.name}</td>
            <td>{game.genre}</td>
            <td>{game.puntaje}</td>
            <td>{game.edition}</td>
            <td>
                {votesStatus.includes(game._id) ? (
                    "Ya votaste"
                ) : (
                    <Link to={`/judges/votar-juego/${game._id}`} className="linkTable">Votar</Link>
                )}
            </td>
        </tr>
    ))}
</tbody>
        </table>
        </div>
    )
}

export default createVoto;