import * as accountService from '../../services/account-service.js';

function createAccountJudge(req, res){
    accountService.createAccount(req.body).then(
        function(){
            return res.status(201).json({msj: "Cuenta creada"});
        }
    ).catch(
        function(){
            res.status(500).json({ msg: "Algo salio mal" })
        }
    );
}

function login(req, res){
    accountService.createSession(req.body).then(
        function(session){
            return res.status(200).json(session);
        }
    ).catch(
        function (error) {
            console.error("Error en login:", error.message || error);

            if (
                error.msg === "El email no existe" ||
                error.msg === "Los datos de acceso no son correctos"
            ) {
                return res.status(401).json({ msg: error.message });
            }

            return res.status(500).json({ msg: error.message });
        }
    );
}

function logout(req, res){
    accountService.deleteSession(req.token).then(
        function(){
            res.status(200).json({});
        }
    ).catch(
        function(){
            res.status(500).json({ msg: "no pudo iniciar sesion" })
        }
    );
}

function requestPasswordReset(req, res) {
    const { email } = req.body;

    accountService.generateResetToken(email)
        .then((token) => {
            const link = `http://localhost:5173/reset-password/${token}`;
            console.log("Link resetear contraseña:", link);
            return res.status(200).json({ msg: "Enlace generado. Revisa la consola del servidor." });
        })
        .catch((err) => {
            return res.status(400).json({ msg: err.message });
        });
}

function applyPasswordReset(req, res) {
    const token = req.params.token;
    const { password: newPassword } = req.body;

    accountService.resetPassword(token, newPassword)
        .then(() => {
            return res.status(200).json({ msg: "Contraseña actualizada correctamente." });
        })
        .catch((err) => {
            return res.status(400).json({ msg: err.message });
        });
}


export{
    createAccountJudge,
    logout,
    login,
    requestPasswordReset,
    applyPasswordReset
}

export default{
    createAccountJudge,
    logout,
    login,
    requestPasswordReset,
    applyPasswordReset
}