##################################################################################################
#
# This Dockerfile can be used to build the PHP/app container image for all environments.
#
# The process uses a multi-stage build that can roughly be represented like this:
# [Zitec PHP-dev base image] → [base-dev ] → [final-dev]
#                                                ↥ 
#                                          🡖 [builder]
#                                                ↧ 
# [Zitec PHP-dev prod image] → [base-prod] → [final-prod]
#
# Description of stages:
# ⇒ [base-prod ] - starts from the Zitec PHP-prod base image and adds only the minimal extensions and packages
#                   required by the application. It does NOT include any application code.
# ⇒ [base-dev  ] - starts from the Zitec PHP-dev base image and adds the extensions and packages required by
#                   the application, as well as some app-specific debug and dev tools. 
#                   It does NOT include any application code.
# ⇒ [builder   ] - starts from the [base-dev] image, installs the code building tools and generates the code
#                   package (code + dependencies) that can be deployed on multiple environments.
#                   This stage should never be used by itself, it just generates assets for the final stages.
# ⇒ [final-dev ] - starts from the [base-dev] image and harvests the dev-specific code package from the 
#                   [builder] stage to generate a full runtime + code package image.
# ⇒ [final-prod] - starts from the [base-prod] image and harvests the dev-specific code package from the 
#                   [builder] stage to generate a full runtime + code package image.
#
# Here's how the various stages can be used to build images for all environment:
# ⇒ [local   ] - build up to the [base-dev] stage then mount the code as a volume to /var/www/html
# ⇒ [dev     ] - build up to the [final-dev] stage and use as-is
# ⇒ [stg/prod] - build up to the [final-prod] stage and use as-is
#
################################################################################################

################################################################################################
#
# [BASE-*] - stages used to extend the standard Zitec PHP images and add OS packages, PHP
# extensions and other features that must be available on all environments (including local).
#
# A lot of code is duplicated between the [base-dev] and [base-prod] stages, but that is
# currently the most elegant way we could find to build all the necessary images using
# the same Dockerfile.
#
################################################################################################

################################################################################################
# [BASE-DEV] - base stage used both for the local environment and downstream dev images
################################################################################################
FROM registry.zitec.com/docker/php-for-docker:8.4-slim-1.4.12-dev as base-dev

# Add the custom packages/PHP extensions required by the application or just leave empty 
# to use the base PHP image.
# You can see an example here: https://github.com/mlocati/docker-php-extension-installer

################################################################################################
# [BASE-PROD] - base stage used as a bedrock for the staging/prod environments
################################################################################################
FROM registry.zitec.com/docker/php-for-docker:8.4-slim-1.4.12-prod as base-prod

# Add the custom packages/PHP extensions required by the application or just leave empty 
# to use the base PHP image. 
# You can see an example here: https://github.com/mlocati/docker-php-extension-installer

################################################################################################
#
# [BUILDER] - this stage is used mainly to install the application's dependencies, copy the 
# source code and configure file permissions.
# 
# It should never be the final stage when building an image.
#
################################################################################################
FROM base-dev as build

# Extra flags to pass to Composer when installing the packages
ARG COMPOSER_EXTRA_FLAGS=""

# Extra flags to pass to yarn when installing the packages
ARG YARN_EXTRA_FLAGS=""

# Create the required var directory and its sub-directories, then make them writeable
RUN set -xe \
 && mkdir -p var/cache \
 && mkdir -p var/log \
 && chmod -R a+rw var

# Copy the composer.json and lock files to the container and install the dependencies
COPY composer.json composer.lock ./

# Install the packages and generate the optimized autoload file
RUN composer install --no-interaction --no-scripts --optimize-autoloader --no-progress ${COMPOSER_EXTRA_FLAGS}

# Now install the dependecies for front-end components
COPY package.json yarn.lock ./
RUN yarn install --ignore-scripts --ignore-optional --pure-lockfile ${YARN_EXTRA_FLAGS} \
    && yarn cache clean

# Copy the source code to the container
# Please make sure this source path is relative to the build context
COPY . /var/www/html

################################################################################################
#
# [FINAL-*] - these stages builds upon the corresponding [BASE-(dev/prod)] stage and harvests
# the application package generated by the [BUILDER] stage.
#
################################################################################################

################################################################################################
# [FINAL-DEV] - final stage for application images used by dev/test environments
################################################################################################
FROM base-dev as final-dev

COPY --from=build /var/www/html /var/www/html

# Enable Symfony preloading.
COPY automation/.docker/php/config/preload.ini /usr/local/etc/php/conf.d/

# Create yarn folders and config file + composer folder + remove xdebug log file
RUN mkdir -p /.cache/yarn && chmod -R a+rw /.cache/yarn \
    && mkdir -p /.yarn && chmod -R a+rw /.yarn \
    && touch /.yarnrc && chmod -R a+rw /.yarnrc \
    && mkdir -p /.composer && chmod -R a+rw /.composer \
    && rm -rf /tmp/xdebug.log && touch /tmp/xdebug.log \
    && chown root:root /tmp/xdebug.log \
    && chmod 666 /tmp/xdebug.log


CMD ["php-fpm"]

################################################################################################
# [FINAL-PROD] - final stage for application images used by prod and prod-like environments
################################################################################################
FROM base-prod as final-prod

COPY --from=build /var/www/html /var/www/html

# Enable Symfony preloading.
COPY automation/.docker/php/config/preload.ini /usr/local/etc/php/conf.d/

CMD ["php-fpm", "--nodaemonize"]
