##########################################################################
#
# nginx container for non-local environments. It bundles the standard
# nginx container and config, as well as the application code.
# 
##########################################################################
FROM registry.zitec.com/docker/nginx-for-docker:sf4-1.4.9

# Copy the public resources of the codebase to the container
# Please make sure this source path is relative to the build context
ADD ./public /var/www/html/public
