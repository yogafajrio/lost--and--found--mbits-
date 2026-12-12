
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Menentukan lokasi folder backend
const currentDir = dirname(fileURLToPath(import.meta.url));

// Menentukan lokasi file database
const databasePath = join(currentDir, 'lostfound.db');

// Membuat atau membuka database SQLite
export const db = new DatabaseSync(databasePath);

// Mengaktifkan foreign key
db.exec('PRAGMA foreign_keys = ON');

// Membaca file schema.sql
const schema = readFileSync(
  join(currentDir, 'schema.sql'),
  'utf8'
);

// Membuat tabel dan memasukkan kategori awal
db.exec(schema);

console.log('Database Lost and Found MB ITS berhasil disiapkan!');
console.log(`Lokasi database: ${databasePath}`);
