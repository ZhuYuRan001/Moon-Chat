# Database Convention

## Primary Stores

- PostgreSQL for persistent relational data
- Redis for cache, presence, and realtime coordination

## Naming Convention

- Tables use `snake_case` plural names.
- Primary keys use `id`.
- Foreign keys use `{entity}_id`.
- Timestamps use `created_at` and `updated_at`.
- Soft delete fields use `deleted_at`.
