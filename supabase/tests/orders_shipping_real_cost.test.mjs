// Teste la migration « coût réel d'envoi » des commandes sur un PostgreSQL en mémoire (PGlite).
// Lancer : npm run test:sql
import { PGlite } from '@electric-sql/pglite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const up = fs.readFileSync(ROOT + '/migrations/20261128120000_orders_shipping_real_cost.sql', 'utf8');
const down = fs.readFileSync(ROOT + '/rollback/20261128120000_orders_shipping_real_cost.down.sql', 'utf8');
const db = new PGlite();
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok  ', m); } else { fail++; console.log('  FAIL', m); } };
const throws = async (sql, m) => { try { await db.exec(sql); ok(false, m + ' (aucune erreur)'); } catch (e) { ok(true, m + ' -> ' + e.message.split('\n')[0].slice(0, 70)); } };
const col = async () => (await db.query(`select count(*)::int c from information_schema.columns where table_name='orders' and column_name='shipping_real_cost_jpy'`)).rows[0].c;

// Table orders simplifiée, avec des commandes existantes
await db.exec(`
 create table public.orders (id bigint primary key, client_name text, shipping_cost_jpy integer, item_price_jpy integer);
 insert into public.orders values (1, 'Tatiana', 0, 11000), (2, 'Lanza', 87300, 1214208);
`);
const snapshot = async () => JSON.stringify((await db.query(`select id, client_name, shipping_cost_jpy, item_price_jpy from public.orders order by id`)).rows);
const before = await snapshot();

console.log('1. Application');
await db.exec(up); ok((await col()) === 1, 'colonne ajoutée');
await db.exec(up); ok((await col()) === 1, 'migration rejouable');
ok((await snapshot()) === before, 'aucune donnée existante modifiée');
let r = await db.query(`select count(*)::int c from public.orders where shipping_real_cost_jpy is null`);
ok(r.rows[0].c === 2, 'vide (non renseigné) par défaut');

console.log('2. Valeurs');
await db.exec(`update public.orders set shipping_real_cost_jpy = 4410 where id = 1; update public.orders set shipping_real_cost_jpy = 0 where id = 2;`);
r = await db.query(`select shipping_cost_jpy - shipping_real_cost_jpy as marge from public.orders where id = 1`);
ok(r.rows[0].marge === -4410, 'marge = livraison facturée − coût réel');
await throws(`update public.orders set shipping_real_cost_jpy = -1 where id = 1`, 'coût négatif refusé');
await throws(`update public.orders set shipping_real_cost_jpy = 20000000 where id = 1`, 'coût absurde refusé');

console.log('3. Retour arrière');
await db.exec(down); ok((await col()) === 0, 'colonne supprimée');
ok((await snapshot()) === before, 'le reste des commandes est intact');
await db.exec(down); ok(true, 'retour arrière rejouable');
await db.exec(up); ok((await col()) === 1, 'migration réapplicable');

console.log(`\n${pass} reussis, ${fail} echoues`);
process.exit(fail ? 1 : 0);
