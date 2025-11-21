# Variables
DOCKER_COMPOSE = docker compose
PROJECT_NAME = greenroots
ENV_FILE = .env.docker

.PHONY: build build-prod up down restart logs ps sh api-shell db-shell clean help db-migrate-dev db-migrate-reset db-migrate-deploy db-seed db-reset db-studio db-studio-host db-generate logs-shell logs-watch

## Build all containers
build:
	@echo "🔨 Building containers..."
	$(DOCKER_COMPOSE) --env-file $(ENV_FILE) build
# 	sudo chown -R $USER:$USER /var/www/html/greenroots-cda/*/
	cd front/ && npm i && cd .. && cd api/ && npm i
	$(DOCKER_COMPOSE) --env-file $(ENV_FILE) up -d

## Build production containers
build-prod:
	@echo "🔨 Down containers"
	$(DOCKER_COMPOSE) --env-file .env.docker.prod down
	@echo "🔨 Building production containers..."
	$(DOCKER_COMPOSE) -f docker-compose.prod.yml --env-file .env.docker.prod build --no-cache
	@echo "🔨 Up production containers..."
	$(DOCKER_COMPOSE) -f docker-compose.prod.yml --env-file .env.docker.prod up -d
	@echo "🔨 DB reset"
	$(DOCKER_COMPOSE) -f docker-compose.prod.yml --env-file .env.docker.prod exec api npm run db:migrate:reset
	@echo "🔨 Apply migrations"
	$(DOCKER_COMPOSE) -f docker-compose.prod.yml --env-file .env.docker.prod exec api npm run db:migrate:deploy
	@echo "🔨 Apply seed"
	$(DOCKER_COMPOSE) -f docker-compose.prod.yml --env-file .env.docker.prod exec api npm run db:seed

build-prod-ci:
	@echo "🔨 Building production containers (CI only)..."
	$(DOCKER_COMPOSE) -f docker-compose.prod.yml --env-file .env.docker.ci build

build-ci:
	@echo "🔨 Building production containers (CI only)..."
	$(DOCKER_COMPOSE) -f docker-compose.yml --env-file .env.docker.example build
	$(DOCKER_COMPOSE) --env-file .env.docker.example up -d
	$(DOCKER_COMPOSE) --env-file .env.docker.example exec api npm run db:generate
	$(DOCKER_COMPOSE) --env-file .env.docker.example exec api npm run db:migrate:reset
	$(DOCKER_COMPOSE) --env-file .env.docker.example exec api npm run db:migrate:deploy

## Start all containers in background
up:
	@echo "🚀 Starting containers..."
	$(DOCKER_COMPOSE) --env-file .env.docker up -d

## Stop and remove all containers
down:
	@echo "🛑 Stopping containers..."
	$(DOCKER_COMPOSE) --env-file .env.docker down

## Restart all containers
restart:
	@echo "🔁 Restarting containers..."
	$(DOCKER_COMPOSE) --env-file .env.docker restart

## Show running containers
ps:
	$(DOCKER_COMPOSE) --env-file .env.docker ps

## Show logs (use LOGS=api or LOGS=db and LOGS=front for specific service)
logs:
	@echo "📜 Showing logs..."
	$(DOCKER_COMPOSE) --env-file .env.docker logs -f $(LOGS)

## Open shell in API container
api-shell:
	@echo "💻 Opening shell in API container..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec api sh

## Open shell in Postgres container
db-shell:
	@echo "🐘 Opening shell in Postgres container..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec db bash

## Open shell in Front container
front-shell:
	@echo "💻 Opening shell in Front container..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec front sh

## Watch front (dev mode)
front-watch:
	@echo "👀 Starting Vite in watch mode..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec front npm run dev -- --host 0.0.0.0

## Build front for production
front-build:
	@echo "🏗️ Building front for production..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec front npm run build

## Open shell in Admin container
admin-shell:
	@echo "💻 Opening shell in Admin container..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec admin sh

## Watch admin (dev mode)
admin-watch:
	@echo "👀 Starting React Admin in watch mode..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec admin npm run dev -- --host 0.0.0.0

## Build admin for production
admin-build:
	@echo "🏗️ Building Admin for production..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec admin npm run build

## Clean volumes and containers completely
clean:
	@echo "🔥 Removing all containers, networks and volumes..."
	$(DOCKER_COMPOSE) --env-file .env.docker down -v --remove-orphans

## Show this help
help:
	@echo ""
	@echo "🧭 Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?##' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}'
	@echo ""



## Database migrations - Prisma
db-migrate-dev:
	@echo "🗄️ Running Prisma migrations in dev mode..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec api npm run db:migrate:dev

db-migrate-reset:
	@echo "🔄 Resetting database and running migrations..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec api npm run db:migrate:reset

db-migrate-deploy:
	@echo "📤 Deploying migrations to production..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec api npm run db:migrate:deploy

db-generate:
	@echo "⚙️ Generating Prisma client..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec api npm run db:generate

db-studio-host:
	@echo "🎨 Opening Prisma Studio on http://0.0.0.0:5555..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec api npx prisma studio --browser none --hostname 0.0.0.0

db-seed:
	@echo "🌱 Seeding database..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec api npm run db:seed

db-reset:
	@echo "🔥 Full database reset (migrate + seed)..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec api npm run db:reset

## Open shell in Logs Services container
logs-shell:
	@echo "💻 Opening shell in Logs Services container..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec logs-services sh

## Watch logs-services (dev mode)
logs-watch:
	@echo "👀 Starting Logs Services in watch mode..."
	$(DOCKER_COMPOSE) --env-file .env.docker exec logs-services npm run dev

## Logs Services logs
logs-logs:
	@echo "📜 Showing Logs Services logs..."
	$(DOCKER_COMPOSE) --env-file .env.docker logs -f logs-services

