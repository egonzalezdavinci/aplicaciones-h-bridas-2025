import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateGames() {
    const [name, setName] = useState('');
    const [genre, setGenre] = useState('');
    const [members, setMembers] = useState('');
    const [edition, setEdition] = useState('');
    const [image, setImage] = useState(null);

    const [errorAuth, setErrorAuth] = useState('');
    const navigate = useNavigate();

    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };

    const createGame = (event) => {
        event.preventDefault();

        const formData = new FormData();
        formData.append('name', name);
        formData.append('genre', genre);
        formData.append('members', members);
        formData.append('edition', edition);
        if (image) {
            formData.append('image', image);
        }

        fetch('http://localhost:2023/api/view/games', {
            method: 'POST',
            body: formData,
        })
            .then(async (response) => {
                if (!response.ok) {
                    throw await response.json();
                }
                setErrorAuth('');
                navigate('/all-games', { replace: true });
                return response.json();
            }).catch((error) => {
                setErrorAuth(
                    error?.errorAuth?.details?.join(' | ') ||
                    error?.errorAuth?.message ||
                    'Error al enviar el juego'
                );
                });
        };

    return (
        <div className="contentDiv">
            <h1>Sumá tu juego</h1>
            <div className="content-form">
                <p>Completá el siguiente formulario y registrate para participar.</p>
                <label class="error-form-create-game">{errorAuth}</label>
                <form onSubmit={createGame} encType="multipart/form-data">
                    <div>
                        <label htmlFor="name">Nombre del Juego:</label>
                        <input type="text" onChange={(e) => setName(e.target.value)} value={name} id="name" name="name" required/>
                    </div>
                    <div>
                        <label htmlFor="image">Imagen:</label>
                        <input type="file" id="image" name="image" accept="image/*" onChange={handleImageChange} />
                    </div>
                    <div>
                        <label htmlFor="genre">Género:</label>
                        <input type="text" onChange={(e) => setGenre(e.target.value)} value={genre} id="genre" name="genre" required/>
                    </div>
                    <div>
                        <label htmlFor="members">Miembros del equipo:</label>
                        <input type="text" onChange={(e) => setMembers(e.target.value)} value={members} id="members" name="members" required/>
                    </div>
                    <div>
                        <label htmlFor="edition">Año:</label>
                        <input type="text" onChange={(e) => setEdition(e.target.value)} value={edition} id="edition" name="edition" required/>
                    </div>
                    <div className="align-button">
                        <button type="submit">Cargar juego</button>
                        <a href="/position">Cancelar</a>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateGames;
