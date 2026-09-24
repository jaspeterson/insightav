.PHONY: all install dev build preview clean help

all: build

node_modules: package.json
	npm install
	@touch node_modules

install: node_modules ## Install dependencies

dev: node_modules ## Start the dev server with hot reload
	npm run dev

build: node_modules ## Build the static site into dist/
	npm run build

preview: build ## Build, then serve dist/ locally
	npm run preview

clean: ## Remove build output and dependencies
	rm -rf dist node_modules

help: ## Show available targets
	@grep -E '^[a-z]+:.*## ' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  %-10s %s\n", $$1, $$2}'
