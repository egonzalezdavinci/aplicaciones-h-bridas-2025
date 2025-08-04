import { MongoClient, ObjectId } from "mongodb";
const client = new MongoClient("mongodb://127.0.0.1:27017");
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
//import { verifySession } from "../middleware/vote-check";
const db = client.db("GAMEJAM_BASE");

const JudgesCollection = db.collection('Judges');
const TokensCollection = db.collection('Tokens');

async function createAccount(account){
    await client.connect();

    const newAccount = {
        ...account
    }

    console.log("accouing: ", account);    

    console.log("new accouing: ",newAccount);

    newAccount.password = await bcrypt.hash(account.password, await bcrypt.genSalt(10))
    await JudgesCollection.insertOne(newAccount)
}

async function verifyAccount(account){
    await client.connect();
    let accountExist = await JudgesCollection.findOne({email: account.email});
    if(!accountExist){
        throw new Error('El email no existe');
    }
    const passComparation = await bcrypt.compare(account.password, accountExist.password);

    if(!passComparation){
        throw new Error('Los datos de acceso no son correctos')
    }

    return { ...account, password: undefined, id_user: accountExist._id, role: accountExist.role}
}

async function createToken(payload){
    const token = jwt.sign(payload, "CLAVE SECRETA");
    await TokensCollection.insertOne({token, email: payload.email});
    return token;
}

async function createSession(account){
    return {
            account: await verifyAccount(account), 
            token: await createToken({...account, password: undefined})
            }
}

async function verifyToken(token){
    await client.connect();
    const payload = jwt.verify(token, "CLAVE SECRETA");

    if(!await TokensCollection.findOne({token})){
        throw {msg: "El token no se encuenta en nuestra base"};
    }
    return payload;
}

async function deleteSession(token){
    await client.connect();
    return await TokensCollection.deleteOne({token});
}


async function generateResetToken(email) {
    await client.connect();

    const user = await JudgesCollection.findOne({ email });
    if (!user) {
        throw new Error("No hay ninguna cuenta con ese correo.");
    }

    const payload = {
        email,
        type: "passwordReset"
    };

    const token = jwt.sign(payload, "CLAVE SECRETA", { expiresIn: '15m' });

    // token temporalmente
    await TokensCollection.insertOne({
        token,
        email,
        createdAt: new Date()
    });

    return token;
}

async function verifyResetToken(token) {
    await client.connect();

    const payload = jwt.verify(token, "CLAVE SECRETA");

    if (!await TokensCollection.findOne({ token })) {
        throw new Error("Este enlace no es válido o ya fue utilizado.");
    }

    return payload;
}

async function resetPassword(token, newPassword) {
    const payload = await verifyResetToken(token);

    const hashedPassword = await bcrypt.hash(newPassword, await bcrypt.genSalt(10));
    await JudgesCollection.updateOne(
        { email: payload.email },
        { $set: { password: hashedPassword } }
    );

    // Eliminar el token usado
    await TokensCollection.deleteOne({ token });

    return true;
}

export{
    createAccount,
    createSession,
    deleteSession,
    verifyToken,
    generateResetToken,
    verifyResetToken,
    resetPassword
    
}

export default{
    createAccount,
    createSession,
    deleteSession,
    verifyToken,
    generateResetToken,
    verifyResetToken,
    resetPassword
}