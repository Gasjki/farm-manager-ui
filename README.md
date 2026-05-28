# StarterPack for Symfony 6.4

## Overview

The goal of this starter pack is to help you build a Symfony 6.4 LTS web application from scratch efficiently. 
It provides sensible default settings, as well as a few helper applications to aid in the development and testing process.

## Prerequisites

Before installing this project, make sure that you have already installed and started the following projects:
* [Traefik - Docker reverse proxy](https://gitlab.zitec.com/docker/traefik-local-reverse-proxy);

## Installing Genie
> Note: if you already have this tool installed, skip this step

* Install Genie as is described in the [dedicated repository](https://gitlab.zitec.com/research/genie);

## Installing the project locally with Genie

* Open a new terminal as administrator in the desired path where you'd like to install the project;
* Run `genie install URL-TO-REPOSITORY DESTINATION-FOLDER-NAME` 
  (e.g.: `genie install ssh://git@git.zitec.ro:6246/symfony/starterpack-for-symfony-6-4.git SymfonyStarterKit64`);
* A prompt with a few questions will appear. You can safely press `Enter` to all of them and at the end the project is
  installed on your machine;
* Now you will need to add the project hostnames and IPs to your `hosts` file. The `hosts` entries will be displayed at
  the end of the installation process, in the form of a list of `sudo genie host add` commands. Run each command in the
  terminal or copy the data and manually add it to your `hosts` file. Please note that in the `hosts` file you should
  first put the IP and then the hostname;
* To initialize the project dependencies (php and js external libraries, create the database, run migrations etc.) you
  must one time run the `genie run init` command.
* In your day-to-day work you can easily start / stop your project by running `genie run up` / `genie run down` from the
  root folder. Please check below the [Useful genie commands](#useful-genie-commands) section for a list of all
  available genie commands.

## Local environment URLs
* Application available at `https://${APP_HOSTNAME}` (e.g.: `https://symfony-starter-kit-local.zitec.dev`)
* Redis web explorer available at `https://redisui-${APP_HOSTNAME}` (e.g.: `https://redisui-symfony-starter-kit-local.zitec.dev`)

## Starting a new repository based on this kit

* Remove git references to starter pack repository `rm -rf .git`;
* Initialize a new repository `git init`;
* Create a new project in GitLab;
* Link the local repo to your new project's remote repository: `git remote add origin [NEW-REPOSITORY-URL]`;
* Add to git all files `git add .` and commit them `git commit -m "Initial version."`;
* Push the initial batch of source files to the new project's remote origin `git push -u origin main`.

## Customizing starter kit for new projects

* Update the `README.md` file with the new project's name and description. Initially, we recommend only to search and update the following string: `symfony-starter-kit`;
* Update `.genierc.yml` file with the new project's name and description. Initially, we recommend only to search and update the following string: `symfony-starter-kit`; 

### Connecting to MySQL
Connecting to MySQL is pretty straightforward: point your MySQL client at `localhost:${MYSQL_LOCAL_PORT}`
(e.g.: `localhost:33501`). Use `root` as the username and the value of the `${MYSQL_ROOT_PASSWORD}` Docker env variable
as the password. If you're looking for an elegant client to use, give [HeidiSQL](https://www.heidisql.com/) a try
(on Linux or macOS you can run it using [Wine](https://wiki.winehq.org/Download)).

### Debugging using XDebug
The PHP image used by the project comes with XDebug installed, activated and configured to connect to the host
machine's port **9000** automatically when a debugging session is initiated.

In order to start a debugging session, just make sure you have an XDebug client running on port 9000 on your machine,
then trigger a debug session by, for instance, appending the `XDEBUG_SESSION_START` query parameter to the URL
(ie: `https://${APP_HOSTNAME}?XDEBUG_SESSION_START`). You can find a comprehensive list of ways to start the remote
debugging session here on [XDebug's dedicated documentation page](https://xdebug.org/docs/remote).

### Static analysis and code style checks

* [PHPStan](https://phpstan.org/)
    * PHPStan is enabled and has [level 6](https://phpstan.org/user-guide/rule-levels) set as default;
    * To manually run a PHPStan check, run `genie run phpstan` from the root folder;
    * Configuration file: `phpstan.neon.dist`;

* [PHP Code Sniffer](https://github.com/squizlabs/PHP_CodeSniffer)
    * PHP Code Sniffer is enabled by default;
    * To manually run a PHP Code Sniffer check, run `genie run phpcs-check` from the root folder;
    * To automatically ask PHP Code Sniffer to fix all the issues reported by the above command (most of them can be fixed automatically!), run `genie run phpcs-fix` from the root folder;
    * Configuration file: `phpcs.xml.dist`;

### Testing
PHPUnit is enabled by default, it's used for both unit and functional tests;
* [Unit testing](https://phpunit.de/)
    * *No unit tests are added* - You can start creating your own unit tests inside the folder `tests/Unit`;
    * To manually run unit tests, run `genie run unit-tests` from the root folder;
    * Configuration file: `phpunit.xml.dist`;
  
* [Functional testing](https://symfony.com/doc/6.4/testing.html#functional-tests)
  * You can start creating your own functional tests inside the folder `tests/Functional`;
  * There is a sample functional test in the `tests/Functional/HomeControllerTest` file, it checks that the homepage returns 404 status code;
  * To manually run functional tests, run `genie run functional-tests` from the root folder;
  * Each functional test will run in a separate transaction, so you can use the database without worrying about the data being persisted;
  * Configuration file: `phpunit.xml.dist`;
  
* [Data fixtures](https://symfony.com/doc/current/bundles/DoctrineFixturesBundle/index.html)
  * Data fixtures are used to populate the database with dummy data for testing purposes;
  * To manually load the fixtures for test environment(--env=test), run `genie run fixtures` from the root folder;
  * Start creating your own fixtures inside the folder `tests/DataFixtures`;

## Gitlab pipelines

### Tests
There are a few Gitlab CI pipelines already set up for testing:
* unit tests - you need to add your own tests as described above;
* functional tests - in order to successfully run the functional tests, you need to define the following [gitlab variables](https://docs.gitlab.com/ee/ci/variables/#for-a-project) (Settings -> CI/CD -> Variables):
  * `DATABASE_URL` - the database URL with the following format: `mysql://root:$DB_ROOT_PASS@mysql:3306/database`
  * `DB_ROOT_PASS` - the root password for the database
  * `SECRET` - the app secret

Both unit and functional _tests results_ will be displayed in the Gitlab CI pipeline test section.  

## Kit components

### Generic components
* Symfony 6.4.* (supported until November 2027)
* PHP (8.4, FPM, [Custom Zitec image](https://gitlab.zitec.com/docker/php-for-docker), Alpine Linux)
* nginx (1.22.1, [Custom Zitec image](https://gitlab.zitec.com/docker/nginx-for-docker), Alpine Linux)
* MySQL (8.1, Debian)
* Redis (7.2.3, Alpine Linux)

## Miscellaneous
### [Installing & configuring AMQP and RabbitMQ](automation/docs/amqp_rabbitmq.md)
### [Installing & configuring Symfony Mailer & Mailhog](automation/docs/mailer.md)

## Useful commands

Note: All described commands can be run from the root folder.

* `genie --help` - Displays a list of all available commands;
* `genie run up` - Starts the local Docker stack;
* `genie run down` - Stops the local Docker stack;
* `genie run delete` - Stops the local Docker stack and removes all containers and volumes;
* `genie run restart` - Restarts the local Docker stack;
* `genie run init` - Initializes the project (installs dependencies, creates the database, runs migrations etc.). Make sure that you have run `genie run up` before;
* `genie host list` - Lists the hosts to point to the Docker stack;
* `genie run logs` - Displays the logs of the PHP container;
* `genie run logs-tail` - Displays and tails the logs of the PHP container;
* `genie run phpstan` - Runs PHPStan;
* `genie run phpunit` - Runs PHPUnit;
* `genie run phpcs-check` - Runs PHP Code Sniffer check;
* `genie run phpcs-fix` - Runs PHP Code Sniffer fixer;
* `genie run php-audit` - Runs `composer audit` to check for known vulnerabilities in the installed PHP dependencies;
* `genie run doctrine-audit` - Runs `php bin/console doctrine:schema:validate` to check if the current mapping is in sync with the database.
* `genie run php-console` - Opens the PHP container console;
* `genie run yarn-dev` - Locally builds the assets in dev mode;
* `genie run yarn-watch` - Locally builds the assets in dev mode and watches for changes.# farm-manager-ui
