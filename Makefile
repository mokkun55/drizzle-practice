up:
	docker compose up -d

down:
	docker compose down

dev:
	docker compose run --rm app sh

studio:
	docker compose exec app npm run db-studio