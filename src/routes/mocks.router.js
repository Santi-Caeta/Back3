import { Router } from 'express';
import { generateUsers } from '../utils/mocking.modules.js';
import userModel from '../dao/models/User.js';
import petsModel from '../dao/models/Pet.js';

const router = Router();

router.get("/mockingpets", (req, res) => {
    const pets = [];
    res.status(200).json({ status: 'success', payload: pets });
});

router.get("/mockingusers", (req, res) => {
    const users = generateUsers(50);
    res.json({ status: 'success', payload: users });
});

router.post("/generateData", async (req, res) => {
    try {
        const { users: numUsers, pets: numPets } = req.body;

        const newUsers = generateUsers(numUsers);
        await userModel.insertMany(newUsers);

        const newPets = [];
        for (let i = 0; i < numPets; i++) {
            newPets.push({ name: `Pet${i + 1}`, species: "Unknown" });
        }
        await petsModel.insertMany(newPets);

        res.json({ status: 'success', message: 'Datos generados e insertados correctamente.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Error al generar o insertar datos.' });
    }
});

export default router;