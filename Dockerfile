# Gunakan official Node.js image yang ringan
FROM node:20-alpine

# Set working directory di dalam container
WORKDIR /app

# Copy package.json dulu (untuk caching layer Docker)
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy seluruh source code
COPY . .

# Expose port yang digunakan aplikasi
EXPOSE 3000

# Environment variable (opsional)
ENV NODE_ENV=production
ENV PORT=3000

# Perintah untuk menjalankan aplikasi
CMD ["node", "src/app.js"]
