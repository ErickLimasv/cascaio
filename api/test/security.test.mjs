import 'reflect-metadata';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { PrismaService } from '../dist/prisma/prisma.service.js';
import { configureHttp } from '../dist/common/http.js';

process.env.SECRET_KEY = randomUUID();
process.env.BEHIND_CADDY = 'true';
const { AppModule } = await import('../dist/app.module.js');
const users = [];
const records = [{ id: 11, userId: 1 }, { id: 22, userId: 2 }];
// Omitted filters must behave like an unscoped database query.
function matches(row, where = {}) {
  return Object.entries(where).every(([key, val]) => val === undefined || row[key] === val);
}
const lookup = ({ where }) => records.find(r => matches(r, where));
const table = {
  findFirst: lookup, findUnique: lookup,
  findMany: ({ where }) => records.filter(r => matches(r, where)),
};
const db = {
  expense: table, income: table, establishment: table,
  userAccess: { create: () => ({}) },
  user: {
    create: ({ data }) => {
      const user = { ...data, id: users.length + 1 };
      users.push(user);
      return user;
    },
    findUnique: ({ where }) => users.find(u => matches(u, where)),
    update: ({ where, data }) => Object.assign(users.find(u => matches(u, where)), data),
  },
};
let app, api;
const sessions = [];
before(async () => {
  const mod = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(PrismaService).useValue(db).compile();
  app = mod.createNestApplication();
  configureHttp(app);
  await app.init();
  api = request(app.getHttpServer());
  for (const name of ['Ana', 'Bia']) {
    const res = await api.post('/auth/signup').send({
      name, email: name.toLowerCase() + '@example.test', password: 'Teste!123456',
    }).expect(201);
    sessions.push(res.headers['set-cookie'][0].split(';')[0]);
  }
});
after(async () => app?.close());

test('API hardening applies to authenticated and rejected requests', async () => {
  for (const cookie of [null, sessions[0]]) {
    const req = api.get('/auth');
    if (cookie) req.set('Cookie', cookie);
    const res = await req.expect(cookie ? 200 : 401)
      .expect('X-Content-Type-Options', 'nosniff')
      .expect('X-Frame-Options', 'DENY')
      .expect('Content-Security-Policy', /frame-ancestors 'none'/)
      .expect('Referrer-Policy', 'no-referrer')
      .expect('Cache-Control', 'no-store');
    assert.equal(res.headers['x-powered-by'], undefined);
  }
});

for (const resource of ['expenses', 'incomes', 'establishments']) {
  test(resource + ' isolates two authenticated accounts', async () => {
    for (const [i, cookie] of sessions.entries()) {
      const path = '/' + resource;
      const other = records[1 - i].id;
      const res = await api.get(path).set('Cookie', cookie).expect(200);
      assert.deepEqual(res.body.map(row => row.id), [records[i].id]);
      const changes = resource === 'establishments' ? { name: 'Loja' } : { amount: 25 };
      await api.patch(path + '/' + other).set('Cookie', cookie).send(changes).expect(403);
      await api.delete(path + '/' + other).set('Cookie', cookie).expect(403);
      if (resource !== 'establishments') {
        await api.patch(path + '/' + records[i].id).set('Cookie', cookie)
          .send({ establishmentId: other }).expect(404);
      }
    }
  });
}

test('salary changes only affect the signed-in profile', async () => {
  await api.patch('/auth/salary').set('Cookie', sessions[0]).send({ netSalary: 2000 }).expect(200);
  assert.equal(users[0].netSalary, 2000);
  assert.equal(users[1].netSalary, undefined);
});

test('auth quotas are independent per client behind Caddy', async () => {
  for (const [route, limit] of [['signin', 5], ['signup', 3]]) {
    const attempt = ip => api.post('/auth/' + route).set('X-Forwarded-For', ip).send({});
    for (let i = 0; i < limit; i++) await attempt('192.0.2.1').expect(400);
    await attempt('192.0.2.1').expect(429).expect('Retry-After', /^\d+$/);
    await attempt('192.0.2.2').expect(400);
  }
});

test('write quota is separate from reads and total quota spans routes', async () => {
  const call = (method, path) => api[method](path).set('X-Forwarded-For', '192.0.2.3');
  for (let i = 0; i < 30; i++) await call('patch', '/auth/name').expect(401);
  await call('delete', '/expenses/11').expect(429);
  for (let i = 0; i < 89; i++) await call('get', '/auth').expect(401);
  await call('get', '/expenses').expect(429);
});
