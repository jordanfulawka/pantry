import { QueryResult } from 'pg';
import { pool } from './pool';

async function createHousehold({
  name,
  userId,
}: {
  name: string;
  userId: string;
}) {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    let text = 'INSERT INTO households(name) VALUES ($1) RETURNING *';
    let values = [name];
    const household = await client.query(text, values);

    text =
      'INSERT INTO household_members(household_id, user_id) VALUES ($1, $2) RETURNING *';
    values = [household.rows[0].id, userId];
    await client.query(text, values);

    await client.query('COMMIT');

    return household.rows[0];
  } catch (e) {
    await client.query('ROLLBACK');
  } finally {
    client.release();
  }
}

export { createHousehold };
