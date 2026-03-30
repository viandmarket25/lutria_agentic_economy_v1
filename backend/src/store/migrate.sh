#!/bin/bash -i

# Change to project root directory
cd "$(dirname "$0")/../.."

npx sequelize-cli db:migrate:undo:all
# migration remove database tables
npx sequelize-cli db:seed:undo --seeders-path src/store/migrations --seed migrate.js

npx sequelize-cli db:seed --seeders-path src/store/migrations --seed migrate.js

# data seed
npx sequelize-cli db:seed:undo --seed src/store/seeders/seed.js && npx sequelize-cli db:seed --seed src/store/seeders/seed.js