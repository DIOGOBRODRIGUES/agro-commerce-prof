import express from 'express';
import cors from 'cors';
import { router } from './routes.js';
 
export const app = express();
 
// Middlewares globais
app.use(express.json());
app.use(cors());
 
// Rotas
app.use(router);