import { useState } from "react";

function forgotPassword() {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSuccess('');
    setError('');

    try {
      const response = await fetch('http://localhost:2023/api/reset-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Algo salió mal');
      }

      //setSuccess(result.message || 'Link generado. Revisá la consola del servidor.');
      setSuccess(result.msg || 'Link generado...');
    } catch (err) {
      //setError(err.message);
      throw new Error(result.msg || 'Algo salió mal')
    }
  };

  return (
    <div className="contentDiv">
      <h1>Restablecer contraseña</h1>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button type="submit">Generar link</button>

        {success && <p style={{ color: 'green' }}>{success}</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </form>
    </div>
  );
}

export default forgotPassword;