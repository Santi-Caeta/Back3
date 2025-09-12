import app from '../../src/app.js';
import request from 'supertest';
import { expect } from 'chai';

describe('Tests funcionales para users.router.js', () => {
    let testUserId;

    before(async () => {
        const uniqueEmail = `testuser_${Date.now()}@example.com`;
        const newUser = {
            first_name: "Test",
            last_name: "User",
            email: uniqueEmail,
            password: "password123",
            role: "user"
        };
        
        try {
            const response = await request(app).post('/api/users').send(newUser);
            
            if (response.body.status === 'success') {
                testUserId = response.body.payload._id;
                console.log(`Usuario de prueba creado con ID: ${testUserId}`);
            } else {
                console.error("No se pudo crear el usuario de prueba. La prueba fallará. Respuesta del servidor:", response.body);
                throw new Error('La creación del usuario de prueba falló.');
            }
        } catch (error) {
            console.error("Error en el hook de creación de usuario:", error.message);
            throw error;
        }
    });

    it('Debería obtener todos los usuarios', async () => {
        const response = await request(app).get('/api/users');
        expect(response.status).to.equal(200);
        expect(response.body.status).to.equal('success');
        expect(response.body.payload).to.be.an('array');
    });

    it('Debería obtener un usuario por su ID', async () => {
        if (!testUserId) {
            throw new Error('El ID de usuario de prueba no está disponible.');
        }
        const response = await request(app).get(`/api/users/${testUserId}`);
        expect(response.status).to.equal(200);
        expect(response.body.payload).to.have.property('_id', testUserId);
    });

    it('Actualizar un usuario existente', async () => {
        if (!testUserId) {
            throw new Error('El ID de usuario de prueba no está disponible.');
        }
        const updatedUser = { first_name: "Updated Name" };
        const response = await request(app).put(`/api/users/${testUserId}`).send(updatedUser);
        expect(response.status).to.equal(200);
        expect(response.body.status).to.equal('success');
    });

    it('Eliminar un usuario', async () => {
        if (!testUserId) {
            throw new Error('El ID de usuario de prueba no está disponible.');
        }
        const response = await request(app).delete(`/api/users/${testUserId}`);
        expect(response.status).to.equal(200);
        expect(response.body.status).to.equal('success');
    });
});
