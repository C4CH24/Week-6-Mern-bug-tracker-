const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../../src/app');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany();
  }
});

describe('Bug Routes - Integration Tests', () => {
  let testBug;

  beforeEach(async () => {
    // Create a test bug
    testBug = {
      title: 'Integration Test Bug',
      description: 'This is a test bug for integration testing',
      priority: 'high',
      status: 'open',
      reporter: 'Test User'
    };

    const response = await request(app)
      .post('/api/bugs')
      .send(testBug)
      .expect(201);

    testBug = response.body.data;
  });

  describe('GET /api/bugs', () => {
    it('should get all bugs', async () => {
      const response = await request(app)
        .get('/api/bugs')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(1);
      expect(response.body.data[0].title).toBe(testBug.title);
    });
  });

  describe('GET /api/bugs/:id', () => {
    it('should get a single bug by ID', async () => {
      const response = await request(app)
        .get(`/api/bugs/${testBug._id}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data._id).toBe(testBug._id);
    });

    it('should return 404 for non-existent bug', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      await request(app)
        .get(`/api/bugs/${fakeId}`)
        .expect(404);
    });
  });

  describe('POST /api/bugs', () => {
    it('should create a new bug', async () => {
      const newBug = {
        title: 'New Integration Bug',
        description: 'Description for new bug',
        priority: 'medium',
        status: 'open',
        reporter: 'New User'
      };

      const response = await request(app)
        .post('/api/bugs')
        .send(newBug)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(newBug.title);

      // Verify the bug was actually created
      const getResponse = await request(app)
        .get('/api/bugs')
        .expect(200);

      expect(getResponse.body.data).toHaveLength(2);
    });

    it('should return 400 for invalid bug data', async () => {
      const invalidBug = {
        description: 'Missing title'
      };

      const response = await request(app)
        .post('/api/bugs')
        .send(invalidBug)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.errors).toContain('Title is required');
    });
  });

  describe('PUT /api/bugs/:id', () => {
    it('should update an existing bug', async () => {
      const updates = {
        title: 'Updated Bug Title',
        status: 'in-progress',
        assignee: 'Developer'
      };

      const response = await request(app)
        .put(`/api/bugs/${testBug._id}`)
        .send(updates)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(updates.title);
      expect(response.body.data.status).toBe(updates.status);
    });

    it('should return 404 for non-existent bug', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      await request(app)
        .put(`/api/bugs/${fakeId}`)
        .send({ title: 'Updated' })
        .expect(404);
    });
  });

  describe('DELETE /api/bugs/:id', () => {
    it('should delete an existing bug', async () => {
      await request(app)
        .delete(`/api/bugs/${testBug._id}`)
        .expect(200);

      // Verify the bug was actually deleted
      const getResponse = await request(app)
        .get('/api/bugs')
        .expect(200);

      expect(getResponse.body.data).toHaveLength(0);
    });

    it('should return 404 for non-existent bug', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      await request(app)
        .delete(`/api/bugs/${fakeId}`)
        .expect(404);
    });
  });
});