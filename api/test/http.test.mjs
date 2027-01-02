import 'reflect-metadata';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { PrismaService } from '../dist/prisma/prisma.service.js';
import { configureHttp } from '../dist/common/http.js';

process.env.SECRET_KEY = randomUUID();
process.env.CORS_ORIGIN = 'https://app.example.test';
const { AppModule } = await import('../dist/app.module.js');
const credentials = { email: 'teste@example.test', password: 'Teste!123456' };
let app, api, cookie, user;
const scopedRead = async ({ where }) => {
  if (where.userId_name?.userId === 7) return null;
  assert.equal(where.userId, 7);
  return where.id === 1 ? { id: 1, name: 'Loja' } : null;
};
const writes = [];
const records = {
  findFirst: scopedRead,
  findUnique: scopedRead,
  update: async ({ where, data }) => {
    assert.deepEqual(where, { id: 1, userId: 7 });
    writes.push({ method: 'PATCH', data });
  },
  delete: async ({ where }) => {
    assert.deepEqual(where, { id: 1, userId: 7 });
    writes.push({ method: 'DELETE' });
  },
};
const db = {
  userAccess: { create: async () => ({}) },
  user: {
    create: async ({ data }) => (user = { ...data, role: 'USER', id: 7 }),
    findUnique: async ({ select }) => user && Object.fromEntries(
      Object.keys(select).map(key => [key, user[key]])),
  },
  expenseType: { findUnique: async () => ({ id: 3 }) },
  expense: records, income: records, establishment: records,
};

before(async () => {
  const module = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(PrismaService).useValue(db).compile();
  app = module.createNestApplication();
  configureHttp(app);
  await app.listen(0, '127.0.0.1');
  api = request(app.getHttpServer());
  await api.post('/auth/signup').send({ ...credentials, name: 'Teste' }).expect(201);
  const login = await api.post('/auth/signin').send(credentials).expect(200);
  cookie = login.headers['set-cookie'][0];
});
after(async () => app?.close());

void test('session cookie, private profile and logout', async () => {
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /SameSite=Lax/);
  const profile = await api.get('/auth').set('Cookie', cookie.split(';')[0])
    .expect('Cache-Control', 'no-store').expect(200);
  assert.deepEqual(profile.body, { name: 'teste', email: credentials.email });
  await api.post('/auth/logout').expect('Set-Cookie', /access_token=;/).expect(200);
});

void test('ordinary accounts cannot administer users', async () => {
  await api.delete('/auth/8').set('Cookie', cookie.split(';')[0]).expect(403);
});

for (const resource of ['expenses', 'incomes', 'establishments']) {
  void test(resource + ' requires a session and enforces ownership', async () => {
    const path = '/' + resource;
    await api.get(path + '/page').expect(401);
    const session = cookie.split(';')[0];
    await api.delete(path + '/2').set('Cookie', session).expect(403);
    await api.delete(path + '/invalid').set('Cookie', session).expect(400);
    const changes = resource === 'establishments' ? { name: 'Loja nova' } : { amount: 10 };
    const before = writes.length;
    await api.patch(path + '/2').set('Cookie', session).send(changes).expect(403);
    assert.equal(writes.length, before);
  });

  void test(resource + ' updates and deletes the selected record', async () => {
    const session = cookie.split(';')[0];
    const path = '/' + resource + '/1';
    const movement = {
      amount: 987.65, date: '2026-11-14', description: 'Teste',
      establishmentId: 1,
    };
    const body = {
      establishments: { name: 'Loja Nova' },
      expenses: { ...movement, classification: 'ESSENTIAL', expenseTypeId: 3, installmentCount: null },
      incomes: { ...movement, incomeType: 'OTHER' },
    }[resource];
    const before = writes.length;
    await api.patch(path).set('Cookie', session).send(body).expect(200);
    assert.equal(writes.at(-1).method, 'PATCH');
    const { data } = writes.at(-1);
    if (resource === 'establishments') {
      assert.equal(data.name, 'loja nova');
    } else {
      assert.equal(data.amount, movement.amount);
      assert.equal(data.date.toISOString(), '2026-11-14T00:00:00.000Z');
      assert.equal(data.establishmentId, 1);
      if (resource === 'expenses') assert.equal(data.installmentCount, null);
    }
    await api.delete(path).set('Cookie', session).expect(200);
    assert.equal(writes.at(-1).method, 'DELETE');
    assert.equal(writes.length, before + 2);
  });
}

void test('invalid dates, values and extra fields are rejected before persistence', async () => {
  for (const input of [{ date: '2026-02-30' }, { date: '2026-02-01T00:00:00Z' },
    { amount: 100000000 }, { amount: -1 }, { userId: 8 }]) {
    await api.patch('/expenses/1').set('Cookie', cookie.split(';')[0]).send(input).expect(400);
  }
});

void test('movement filters respect the database identifier range', async () => {
  for (const resource of ['expenses', 'incomes']) {
    for (const field of ['establishment', 'expenseType']) {
      await api.get('/' + resource + '/page').query({ [field]: '2147483648' })
        .set('Cookie', cookie.split(';')[0]).expect(400);
    }
  }
});

void test('establishment details only return the current account records', async () => {
  const session = cookie.split(';')[0];
  await api.get('/establishments/1').set('Cookie', session).expect(200);
  await api.get('/establishments/2').set('Cookie', session).expect(403);
});
