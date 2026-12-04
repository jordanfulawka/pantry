import { QueryResult } from 'pg';
import { pool } from './pool';
import { generateInviteCode } from '../lib/utils';

async function createHousehold({
  name,
  userId,
}: {
  name: string;
  userId: string;
}) {
  // ensure that invite code is unique
  let inviteCode;
  let isUnique = false;

  while (!isUnique) {
    inviteCode = generateInviteCode();

    const existing = await pool.query(
      'SELECT * FROM households WHERE invite_code = $1',
      [inviteCode],
    );

    if (existing.rows.length == 0) {
      isUnique = true;
    }
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    let text =
      'INSERT INTO households(name, invite_code) VALUES ($1, $2) RETURNING *';
    let values = [name, inviteCode];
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

async function addUserToHousehold({
  inviteCode,
  userId,
}: {
  inviteCode: string;
  userId: string;
}) {
  // find household
  const household = await pool.query(
    'SELECT * FROM households WHERE invite_code = $1',
    [inviteCode],
  );

  const householdId = household.rows[0].id;

  // check that user isn't already in household
  const usersInHousehold = await pool.query(
    'SELECT user_id FROM household_members WHERE household_id = $1',
    [householdId],
  );

  const usersInHouseholdIds = usersInHousehold.rows.map((row) => row.user_id);

  console.log(usersInHouseholdIds);

  if (usersInHouseholdIds.includes(userId)) {
    return;
  }

  // add user to household by adding them to household_members
  await pool.query(
    'INSERT INTO household_members(household_id, user_id) VALUES($1, $2) RETURNING *',
    [householdId, userId],
  );
}

export { createHousehold, addUserToHousehold };
