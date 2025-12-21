# Multi-stage build for optimized production image
FROM nginx:alpine AS production

# Copy static files to nginx html directory
COPY index.html styles.css script.js /usr/share/nginx/html/

# Copy custom nginx configuration (optional - using default for simplicity)
# For production, you might want to add custom nginx.conf for better performance

# Expose port 80
EXPOSE 80

# Nginx starts automatically, but we can add a healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost/ || exit 1

# Start nginx
CMD ["nginx", "-g", "daemon off;"]

