# Stage 1: Build the React application
FROM node:20 as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Serve the React application with Nginx
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
# Copy custom Nginx configuration template
COPY nginx.conf /etc/nginx/templates/default.conf.template

# Default port to 80 if not set, though Railway sets PORT
ENV PORT=80

EXPOSE ${PORT}

# Use envsubst to replace ${PORT} in the template with the actual environment variable
CMD ["/bin/sh", "-c", "envsubst '${PORT}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]
