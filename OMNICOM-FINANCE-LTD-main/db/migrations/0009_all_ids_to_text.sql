-- Migration: Convert uuid columns to text for all id and user reference columns
ALTER TABLE user_referral
  ALTER COLUMN id TYPE text USING id::text,
  ALTER COLUMN referrer_id TYPE text USING referrer_id::text,
  ALTER COLUMN referred_user_id TYPE text USING referred_user_id::text;

ALTER TABLE users
  ALTER COLUMN id TYPE text USING id::text;

ALTER TABLE deposits
  ALTER COLUMN id TYPE text USING id::text,
  ALTER COLUMN user_id TYPE text USING user_id::text;

ALTER TABLE balances
  ALTER COLUMN id TYPE text USING id::text,
  ALTER COLUMN user_id TYPE text USING user_id::text;

ALTER TABLE payment_methods
  ALTER COLUMN id TYPE text USING id::text,
  ALTER COLUMN user_id TYPE text USING user_id::text;

ALTER TABLE transactions
  ALTER COLUMN id TYPE text USING id::text,
  ALTER COLUMN user_id TYPE text USING user_id::text; 