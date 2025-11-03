# Variables
DOCKER_COMPOSE = docker compose
PROJECT_NAME = greenroots
ENV_FILE = .env.docker


.PHONY: build up down restart logs ps sh api-shell db-shell clean help

## Build all containers
build:
	@echo "🔨 Building containers..."
	$(DOCKER_COMPOSE) --env-file $(ENV_FILE) build
# 	sudo chown -R $USER:$USER /var/www/html/greenroots-cda/*/
	cd front/ && npm i && cd .. && cd api/ && npm i
	$(DOCKER_COMPOSE) --env-file $(ENV_FILE) up -d

## Start all containers in background
up:
	@echo "🚀 Starting containers..."
	$(DOCKER_COMPOSE) --env-file $(ENV_FILE) up -d

## Stop and remove all containers
down:
	@echo "🛑 Stopping containers..."
	$(DOCKER_COMPOSE) down

## Restart all containers
restart:
	@echo "🔁 Restarting containers..."
	$(DOCKER_COMPOSE) restart

## Show running containers
ps:
	$(DOCKER_COMPOSE) ps

## Show logs (use LOGS=api or LOGS=db and LOGS=front for specific service)
logs:
	@echo "📜 Showing logs..."
	$(DOCKER_COMPOSE) logs -f $(LOGS)

## Open shell in API container
api-shell:
	@echo "💻 Opening shell in API container..."
	$(DOCKER_COMPOSE) exec api sh

## Open shell in Postgres container
db-shell:
	@echo "🐘 Opening shell in Postgres container..."
	$(DOCKER_COMPOSE) exec db bash

## Open shell in Front container
front-shell:
	@echo "💻 Opening shell in Front container..."
	$(DOCKER_COMPOSE) exec front sh

## Watch front (dev mode)
front-watch:
	@echo "👀 Starting Vite in watch mode..."
	$(DOCKER_COMPOSE) exec front npm run dev -- --host 0.0.0.0

## Build front for production
front-build:
	@echo "🏗️ Building front for production..."
	$(DOCKER_COMPOSE) exec front npm run build

## Open shell in Admin container
admin-shell:
	@echo "💻 Opening shell in Admin container..."
	$(DOCKER_COMPOSE) exec admin sh

## Watch admin (dev mode)
admin-watch:
	@echo "👀 Starting React Admin in watch mode..."
	$(DOCKER_COMPOSE) exec admin npm run dev -- --host 0.0.0.0

## Build admin for production
admin-build:
	@echo "🏗️ Building Admin for production..."
	$(DOCKER_COMPOSE) exec admin npm run build

## Clean volumes and containers completely
clean:
	@echo "🔥 Removing all containers, networks and volumes..."
	$(DOCKER_COMPOSE) down -v --remove-orphans

## Show this help
help:
	@echo ""
	@echo "🧭 Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?##' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}'
	@echo ""
