import { MongoClient } from 'mongodb';
import { Log } from '../models/log.model.js'; // Importar el modelo
import dotenv from 'dotenv';

dotenv.config();

const { MONGO_USER, MONGO_PASSWORD, MONGO_HOST, MONGO_PORT, MONGO_NAME } = process.env;
const url = `mongodb://${MONGO_USER}:${MONGO_PASSWORD}@${MONGO_HOST}:${MONGO_PORT}`;
const client = new MongoClient(url);


let isConnected = false;

export const saveLog = async (action, details, isError = false) => {
    try {
        if (!isConnected) {
            await client.connect();
            isConnected = true;
        }
        
        const db = client.db(MONGO_NAME);
        const newLog = new Log(action, details, isError);
        
        await db.collection('logs').insertOne(newLog);
    } catch (err) {
        console.error('Error guardando log:', err.message);
    }
};
