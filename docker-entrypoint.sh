#!/bin/sh
set -e

echo "Waiting for PostgreSQL..."

until nc -z "$DB_HOST" "$DB_PORT"; do
  sleep 1
done

echo "Running migrations..."
yarn migration:run

echo "Running seed..."
yarn seed

# echo "Starting NestJS..."
# exec yarn dev