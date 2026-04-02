import request from 'supertest';
import { expect } from 'chai';
import { validUserId, invalidUserId } from '../utils/testData.js';

const baseUrl = 'https://jsonplaceholder.typicode.com';

describe('Users API', function () {
  it('should return user by valid ID', async function () {
    const response = await request(baseUrl).get(`/users/${validUserId}`);

    expect(response.status).to.equal(200);
    expect(response.body).to.be.an('object');
    expect(response.body.id).to.equal(validUserId);
    expect(response.body).to.have.property('name');
    expect(response.body).to.have.property('email');
  });

  it('should return 404 for invalid user ID', async function () {
  const response = await request(baseUrl)
    .get(`/users/${invalidUserId}`);
    expect(response.status).to.equal(404);
});

  it('should return list of users', async function () {
    const response = await request(baseUrl).get('/users');

    expect(response.status).to.equal(200);
    expect(response.body).to.be.an('array');
    expect(response.body.length).to.be.greaterThan(0);
  });
});