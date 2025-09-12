import request from 'supertest';
import { expect } from 'chai';
import app from '../../src/app.js';

describe('Tests funcionales para adoption.router.js', () => {

    let authToken = 'fake-auth-token';
    let createdAdoptionId;


    it('Todas las solicitudes de adopción', async () => {
        const response = await request(app)
            .get('/api/adoptions')
            .set('Authorization', `Bearer ${authToken}`);
        expect(response.status).to.equal(200);
        expect(response.body).to.be.an('array');
    });

    it('Nueva solicitud de adopción', async () => {
        const userId = '60c72b2f9b1d8e001c8e4a9e'; // ID de usuario de prueba
        const petId = '60c72b2f9b1d8e001c8e4a9f'; // ID de mascota de prueba
        const response = await request(app)
            .post(`/api/adoptions/${userId}/${petId}`)
            .set('Authorization', `Bearer ${authToken}`)
            .send({});
        
        expect(response.status).to.equal(201);
        expect(response.body).to.include({ status: 'pendiente' });
        createdAdoptionId = response.body._id;
    });

    it('Solicitud de adopción por su ID', async () => {
        const response = await request(app)
            .get(`/api/adoptions/${createdAdoptionId}`)
            .set('Authorization', `Bearer ${authToken}`);
        expect(response.status).to.equal(200);
        expect(response.body._id).to.equal(createdAdoptionId);
    });

    it('Falla si el ID de adopción es inválido', async () => {
        const response = await request(app)
            .get('/api/adoptions/invalid-id')
            .set('Authorization', `Bearer ${authToken}`);
        expect(response.status).to.equal(400);
        expect(response.body.error).to.exist;
    });

});