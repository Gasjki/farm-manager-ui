# Installing Symfony Mailer and adding Mailhog to Docker 

### Step 1

Open file `automation/local/docker-compose.yml` and add the following code:

```yaml
  mailsandbox:
    image: 'mailhog/mailhog:v1.0.1'
    restart: 'on-failure:5'
    networks:
      - proxy
      - internal
    labels:
      - 'traefik.enable=true'
      - 'traefik.http.routers.${COMPOSE_PROJECT_NAME}-mailsandbox.entrypoints=websecure'
      - 'traefik.http.routers.${COMPOSE_PROJECT_NAME}-mailsandbox.rule=Host(`mailsandbox-${APP_HOSTNAME}`)'
      - 'traefik.http.routers.${COMPOSE_PROJECT_NAME}-mailsandbox.tls=true'
      - 'traefik.http.services.${COMPOSE_PROJECT_NAME}-mailsandbox.loadbalancer.server.port=8025'
    depends_on:
      - php
```
> Note: This should have same indentation as `php`.

### Step 2

Open file `automation/local/.env.dist` and add the following code at the end of the file:

```yaml
MAILER_DSN=smtp://mailsandbox:1025
```

Repeat this process for `automation/local/.env` file.

### Step 3

Open file `automation/local/docker-compose.yml` and add the following line under `services` => `php` => `environment`:

```yaml
MAILER_DSN=${MAILER_DSN}
```

Your file should look similar to this:

```yaml
php:
    ...
    environment:
    - 'APP_ENV=dev'
    - 'APP_SECRET=...'
    - 'REDIS_HOST=${REDIS_HOST}'
    - 'REDIS_PORT=${REDIS_PORT}'
    - 'MAILER_DSN=${MAILER_DSN}'
```

### Step 4

Open file `.genierc.yml` and add the following line under `hosts` key:
    
```yaml
hosts:
    mailsandbox-symfony-starter-kit-local.zitec.dev: 127.0.0.1
```

**Note**: Please update this line with your project's domain.

### Step 4
Run `genie run up` from the `root` folder to start the new container. After that, you must run `genie host add` to add the new host.

### Step 5
Now, your infrastructure is ready to accept [Symfony Mailer component](https://symfony.com/doc/current/mailer.html).

Access your PHP container by running `genie run php-console` and run the following command: `composer require symfony/mailer`;

#### Note: It will be necessary to install an extra dependency required by your provider. See [here](https://symfony.com/doc/current/mailer.html#using-a-3rd-party-transport) the list of all supported providers.

