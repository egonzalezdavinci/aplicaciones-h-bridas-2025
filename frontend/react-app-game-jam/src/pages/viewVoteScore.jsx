import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function viewVoteScore(){
    const [gameVoteJudge, setGame] = useState({});
    const {idGameView} = useParams();

    useEffect(()=>{
        fetch(`http://localhost:2023/api/vote/${idGameView}`,{
            method: 'GET',
            headers: { 'auth-token': localStorage.getItem('token')}
    })
    .then((response)=> response.json())
    .then((data)=>{
            setGame(data)
        }, [idGameView])
    })
    console.log(gameVoteJudge)
    return(
        <div className="contentDiv">
        <h1>{gameVoteJudge.name}</h1>
        <div className="contentGame">
        <div class="encabezado-vode-game">    
        <h2><strong>{gameVoteJudge.game_name}</strong></h2>
        <small>Código del juego: {gameVoteJudge.game_id}</small>
        </div>
        <p><strong>Jugabilidad:</strong> {gameVoteJudge.jugabilidad}</p>
        <p><strong>Arte:</strong> {gameVoteJudge.arte}</p>
        <p><strong>Sonido:</strong> {gameVoteJudge.sonido}</p>
        <p><strong>Afinidad a la tematica:</strong> {gameVoteJudge.afinidadaALaTematica}</p>
            <div className="align-button">
                <Link to="/judges/mis-votos">Volver</Link>
            </div>
        </div>
    </div>
    )
}

export default viewVoteScore;