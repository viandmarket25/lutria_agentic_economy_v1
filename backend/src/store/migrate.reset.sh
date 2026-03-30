#!/bin/bash -i
cd "$(dirname "$0")/../.."

npx sequelize-cli db:migrate:undo:all
# migration remove database tables
npx sequelize-cli db:seed:undo --seeders-path ./migrations --seed migrate.js

#npx sequelize-cli db:seed --seeders-path ./migrations --seed migrate.js

# data seed
#npx sequelize-cli db:seed:undo --seed seed.js && npx sequelize-cli db:seed --seed seed.js