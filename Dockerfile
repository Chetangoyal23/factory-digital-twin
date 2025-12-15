# Use Node.js 20 Alpine for a small footprint
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files (cache dependencies)
COPY package*.json ./

# Install dependencies (dev deps needed for 'ng build')
RUN npm install

# Copy source code
COPY . .

# Build the Angular application
RUN npm run build

# Expose port (Render/Fly usually default to 8080 or 10000, we use ENV)
ENV PORT=8080
EXPOSE 8080

# Start the unified server
CMD ["npm", "start"]
