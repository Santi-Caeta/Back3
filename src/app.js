import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs'; 
import jsYaml from 'js-yaml'; 

import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoption.router.js';
import sessionsRouter from './routes/sessions.router.js';
import mocksRouter from './routes/mocks.router.js';

const app = express();
const PORT = process.env.PORT || 8080;
const connection = mongoose.connect(``);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(cookieParser());

try {
    const swaggerDocument = fs.readFileSync(path.resolve(__dirname, 'docs/swagger.yaml'), 'utf-8');
    const specs = jsYaml.load(swaggerDocument);
    app.use('/apidocs', swaggerUi.serve, swaggerUi.setup(specs));
} catch (e) {
    console.error('Error al cargar la documentación de Swagger:', e);
}

app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
app.use('/api/adoptions', adoptionsRouter);
app.use('/api/sessions', sessionsRouter);
app.use('/api/mocks', mocksRouter);

app.listen(PORT, () => console.log(`Servidor escuchando en el puerto ${PORT}`));

export default app;