const request = require('supertest');
const mongoose = require('mongoose');

jest.mock('../../services/emailService', () => ({
    generateOTP: jest.fn(),
    sendOTPEmail: jest.fn(),
    sendWelcomeEmail: jest.fn(),
    sendNewApplicationEmail: jest.fn(),
    sendApplicationStatusEmail: jest.fn(),
}));

const app = require('../../server');

describe('GET /health', () => {
    test('reports unavailable while MongoDB is disconnected', async () => {
        const res = await request(app).get('/health');

        expect(mongoose.connection.readyState).not.toBe(1);
        expect(res.status).toBe(503);
        expect(res.body.status).toBe('unavailable');
    });
});
