import {neon} from '@neondatabase/serverless'

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
	throw new Error('Missing DATABASE_URL environment variable');
}
const normalized = connectionString.trim();
if (normalized.startsWith('psql ')) {
	throw new Error("DATABASE_URL contains an invalid 'psql ' prefix — use only the URL starting with 'postgresql://'");
}
let sql;
try {
	sql = neon(normalized);
} catch (err) {
	console.error('Failed to initialize Neon DB connection:', err);
	throw err;
}

export default sql;