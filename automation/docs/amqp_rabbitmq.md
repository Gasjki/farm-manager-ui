# Installing AMQP module and RabbitMQ

### Step 1

Open file `automation/.docker/php/Dockerfile`. You need to add the following code in three section of this file: 
1. Add after `ARG YARN_EXTRA_FLAGS=""` under **build** step;
2. Add after `COPY --from=build /var/www/html /var/www/html` under **final-dev** step;
3. Add after `COPY --from=build /var/www/html /var/www/html` under  **final-prod** step;

```yaml
# Enable ampq
RUN apk add --no-cache rabbitmq-c-dev && \
    mkdir -p /usr/src/php/ext/amqp && \
    curl -fsSL https://pecl.php.net/get/amqp | tar xvz -C "/usr/src/php/ext/amqp" --strip 1 && \
    docker-php-ext-install amqp
```

### Step 2

Open file `automation/local/docker-compose.yml` file and add the following code:

```yaml
  rabbitmq3:
    image: rabbitmq:3-management
    platform: linux/x86_64
    volumes:
      - 'mq-data:/var/lib/rabbitmq'
    ports:
      - '15672:15672'
      - '5672:5672'
      - '5673:5673'
    networks:
      - proxy
      - internal
    labels:
      - 'traefik.enable=true'
      - 'traefik.http.routers.${COMPOSE_PROJECT_NAME}-mq.entrypoints=websecure'
      - 'traefik.http.routers.${COMPOSE_PROJECT_NAME}-mq.rule=Host(`mq-${APP_HOSTNAME}`)'
      - 'traefik.http.routers.${COMPOSE_PROJECT_NAME}-mq.tls=true'
      - 'traefik.http.services.${COMPOSE_PROJECT_NAME}-mq.loadbalancer.server.port=5672'
```
**Note**: This should have same indentation as `php`.

In the same file, add the following code under `volumes`:

```yaml
  mq-data:
    driver: local
```
**Note**: This should have same indentation as `mysql-data`.

### Step 3

a) Open file `automation/local/.env.dist` and add the following line at the end of the file:

```yaml
MESSENGER_TRANSPORT_DSN=amqp://rabbitmq3:5672
```

Repeat this process for `automation/local/.env` file.

### Step 4

Open file automation/local/docker-compose.yml and add the following line under `services` => `php` => `environment`:

```yaml
'MESSENGER_TRANSPORT_DSN=${MESSENGER_TRANSPORT_DSN}'
```

Your file should look similar to this:

```yaml
php:
...
environment:
- 'APP_ENV=dev'
- 'APP_SECRET=${APP_SECRET}'
- 'REDIS_HOST=${REDIS_HOST}'
- 'REDIS_PORT=${REDIS_PORT}'
- 'MESSENGER_TRANSPORT_DSN=${MESSENGER_TRANSPORT_DSN}'
```

### Step 5

Open file `.genierc.yml` and add the following line under `hosts` key:

```yaml
hosts:
    mq-symfony-starter-kit-local.zitec.dev: 127.0.0.1
```

**Note**: Please update this line with your project's domain.

### Step 6
Run `genie run up` from the `root` folder to start the new container. After that, you must run `genie host add` to add the new host.

### Step 7
Now, your infrastructure is ready to accept [Symfony Messenger component](https://symfony.com/doc/current/messenger.html).

Access your PHP container by running `genie run php-console` and run the following command: `composer require symfony/messenger symfony/amqp-messenger`;

#### Note: See [here](https://symfony.com/doc/current/messenger.html#transport-configuration) the list of all supported providers.




