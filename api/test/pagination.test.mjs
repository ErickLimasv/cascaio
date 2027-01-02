import 'reflect-metadata';
import test from 'node:test';
import assert from 'node:assert/strict';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { TableQueryDTO, pageInfo } from '../dist/common/table-query.js';
import { ExpensesService } from '../dist/expenses/expenses.service.js';
import { IncomesService } from '../dist/incomes/incomes.service.js';
import { EstablishmentsService } from '../dist/establishments/establishments.service.js';

for (const [Service, model] of [[ExpensesService,'expense'],[IncomesService,'income']]) {
 await test(model + ': fetches only the requested page with user scope and global filters',async () => {
  const calls = {};
  const prisma = {
   [model]: { count:async args => {calls.count=args;return 25;}, findMany:async args => {calls.rows=args;return [{id:11}];} },
   establishment:{findMany:async args => {calls.options=args;return [{id:5,name:'Loja'}];}},
  };
  const query = Object.assign(new TableQueryDTO(),{page:2,search:'Loja',sort:'highest',from:'2027-01-01',to:'2027-01-31',establishment:'5'});
  const result = await new Service(prisma).getPage(7,query);
  assert.equal(calls.rows.take,10);assert.equal(calls.rows.skip,10);
  assert.equal(calls.rows.where.userId,7);assert.equal(calls.rows.where.establishmentId,5);
  assert.equal(calls.rows.where.date.gte.toISOString(),'2027-01-01T00:00:00.000Z');
  assert.deepEqual(calls.count.where,calls.rows.where);
  assert.deepEqual(calls.rows.orderBy,[{amount:'desc'},{id:'desc'}]);
  assert.equal(calls.options.where.userId,7);
  assert.equal(result.page,2);assert.equal(result.pages,3);assert.equal(result.total,25);
 });
 await test(model + ': clamps an emptied last page after deletion',async () => {
  let offset;
  const prisma = {[model]:{count:async()=>10,findMany:async args=>{offset=args.skip;return [];}},establishment:{findMany:async()=>[]}};
  const result = await new Service(prisma).getPage(7,Object.assign(new TableQueryDTO(),{page:2}));
  assert.equal(result.page,1);assert.equal(offset,0);
 });
 await test(model + ': rejects inverted dates before querying',async () => {
  await assert.rejects(new Service({}).getPage(7,Object.assign(new TableQueryDTO(),{from:'2027-02-01',to:'2027-01-01'})),/Período inválido/);
 });
}

await test('pagination validates and converts HTTP query parameters',async () => {
 const q = plainToInstance(TableQueryDTO,{page:'2',pageSize:'10'});
 assert.equal(q.page,2);assert.equal((await validate(q)).length,0);
 for(const invalid of [{page:'0'},{page:'NaN'},{pageSize:'101'},{pageSize:'-1'},{sort:'invalid'},{from:'2027-02-30'},{establishment:'1 OR 1=1'}]) {
  assert.ok((await validate(plainToInstance(TableQueryDTO,invalid))).length > 0,JSON.stringify(invalid));
 }
 assert.deepEqual(pageInfo(0,new TableQueryDTO()),{total:0,pages:1,page:1,pageSize:10});
});

await test('establishments uses parameterized SQL, period totals and LIMIT/OFFSET',async () => {
 const calls=[];
 const prisma={$queryRaw:async sql=>{calls.push(sql);return calls.length===1?[{total:25n}]:[{id:3,name:'Loja',totalExpenses:'20.50',totalIncomes:'5'}];}};
 const query=Object.assign(new TableQueryDTO(),{page:2,search:"Loja'",sort:'largest-expense',from:'2027-01-01',to:'2027-01-31'});
 const result=await new EstablishmentsService(prisma).getPage(7,query);
 assert.equal(result.page,2);assert.equal(result.items[0].totalExpenses,20.5);
 assert.ok(calls[1].sql.includes('LIMIT ? OFFSET ?'));
 assert.ok(calls[1].sql.includes('"totalExpenses" DESC'));
 assert.ok(!calls[1].sql.includes("Loja'"));
 assert.ok(calls[1].values.includes("Loja'"));
 assert.deepEqual(calls[1].values.slice(-2),[10,10]);
 assert.equal(calls[1].values.filter(v=>v instanceof Date).length,4);
});
