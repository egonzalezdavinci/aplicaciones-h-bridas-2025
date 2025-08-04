import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function createJudge() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');

    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccessMessage('');
        setErrorMessage('');

        fetch('http://localhost:2023/api/account', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password, role })
        })
        .then(async (res) => {
            if (!res.ok) {
                const error = await res.json();
                throw new Error(error?.errorAuth?.message || "Error al crear la cuenta");
            }
            return res.json();
        })
        .then(() => {
            setSuccessMessage("✅ Cuenta creada exitosamente.");
            setName('');
            setEmail('');
            setPassword('');
            setRole('user');
            setTimeout(() => {
                navigate('/judges', { replace: true }); // o donde quieras redirigir
            }, 1500);
        })
        .catch((err) => {
            console.error(err);
            setErrorMessage("❌ No se pudo crear la cuenta.");
        });
    };

    return (
        <div className="contentDiv">
            <h1>Crear nuevo juez</h1>
            <div className="content-form">
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Nombre completo:</label>
                        <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label>Email:</label>
                        <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)}
                            required />
                    </div>
                    <div>
                        <label>Contraseña:</label>
                        <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)}
                            required/>
                    </div>
                    <div>
                        <label>Rol:</label>
                        <select name="role" value={role} onChange={(e) => setRole(e.target.value)} required
                        >
                            <option value="">Seleccionar una opción</option>
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <div className="align-button">
                        <button type="submit">Crear cuenta</button>
                        <Link to={'/judges'}>Cancelar</Link>
                    </div>
                </form>

                {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
                {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
            </div>
        </div>
    );
}

export default createJudge;
