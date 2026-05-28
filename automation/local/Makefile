.PHONY: all
all: install-composer-deps install-yarn-deps compile-assets compile-yarn-dependencies set-project-permissions migrations

.PHONY: install-composer-deps
install-composer-deps: vendor

vendor: composer.json $(wildcard composer.lock)
		composer validate
		composer install --no-interaction --optimize-autoloader

.PHONY: install-yarn-deps
install-yarn-deps: package.json $(wildcard yarn.lock)
			  	   yarn install --force

.PHONY: compile-assets
compile-assets:
	php ./bin/console assets:install

.PHONE: compile-yarn-dependencies
compile-yarn-dependencies: package.json $(wildcard yarn.lock)
						   yarn dev

.PHONY: set-project-permissions
set-project-permissions:
	mkdir -p ./var
	chmod a+rw -R ./var
	chmod a+rw -R ./config

.PHONY: migrations
migrations:
	php ./bin/console d:m:m --no-interaction --allow-no-migration
