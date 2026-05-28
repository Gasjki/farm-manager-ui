# CI/CD pipeline documentation

## Pipeline stages overview

The CI/CD pipeline is divided in 4 stages:
* build-sandbox => prepares a sandbox version of the environment where various tests are performed;
* test => tests the application (code-wise) in the sandbox in order to make sure it meets all the criteria to be built;
* build => builds (packages) the application and prepares it for deployment;
* deploy => deploys the application packages to various environments;

## Testing stage

### Static security testing

Static security testing is performed using the [Zitec CI/CD GitLab Pipelines](https://gitlab.zitec.com/zitec/ci-cd/gitlab-pipelines) and is part of the GitLab build pipeline. If you want to run it manually on your local machine, please see the documentation as it provides such an example.

### Running unit tests, static analysis and code style checks

The kit includes several static application testing tools that can be used to make sure your application is compliant with a multitude of coding best practices and PSR coding standards. Below you will find the tools included, as well as the commands you can execute to run the checks specific to each tool:

* [PHPStan](https://github.com/phpstan/phpstan) with the Symfony and Doctrine extensions:
  * Command: `docker-compose exec php php ./vendor/bin/phpstan`;
  * Configuration file: `phpstan.dist.neon`;
* [PHP_CodeSniffer](https://github.com/squizlabs/PHP_CodeSniffer) with the PSR-1 and PSR-2 standards applied:
  * Command: `docker-compose exec php php ./vendor/bin/phpcs -p`;
  * Configuration file: `phpcs.xml.dist`;
* [PHP Mess Detector (PMD)](https://github.com/phpmd/phpmd)
  * Command: `docker-compose exec php php ./vendor/bin/phpunit`;
  * Configuration file: `phpunit.xml.dist`;
