import request from "supertest";
import httpServer from "../src/index.js";

describe('Calculation demo tests', () => {

    afterAll((done) => {
        httpServer.close(done);
    });

    describe('GET /calc', () => {
        it('should return the sum of two valid numbers', async () => {
            return request(httpServer).get('/calc?num1=8&num2=1&operation=add')
                .timeout(4000)
                .then(response => {
                    expect(response.status).toBe(200);
                    expect(response.body).toEqual({ result: 9 });
                });
        });

        it('should return an error if "num1" or "num2" is not a number', async () => {
            return request(httpServer).get('/calc?num1=onehundred&num2=1&operation=add')
                .timeout(4000)
                .then(response => {
                    expect(response.status).toBe(400);
                    expect(response.body).toEqual({
                        message: 'Either \"num1\" or \"num2\" is a number'
                    });
                });
        });

        it('should return an error if "operation" is not found in objects', async () => {
            return request(httpServer).get('/calc?num1=2&num2=1&operation=powerof2')
                .timeout(4000)
                .then(response => {
                    expect(response.status).toBe(400);
                    expect(response.body).toEqual({
                        message: 'Operation is not available'
                    });
                });
        });

        it('should return an error if "num1" or "num2" is missing', async () => {
            return request(httpServer).get('/calc?num1=&operation=add')
                .timeout(4000)
                .then(response => {
                    expect(response.status).toBe(400);
                    expect(response.body).toEqual({
                        message: 'Either \"num1\" or \"num2\" is a number'
                    });
                });
        });
    });
});