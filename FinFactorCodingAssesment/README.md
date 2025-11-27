# 🌌 NASA APOD Explorer

A beautiful, responsive web application that brings the wonders of space to your screen with NASA's Astronomy Picture of the Day (APOD) API.

![Dashboard](screenshots/dashboard.png)

## 🚀 Features

- 🌟 View today's Astronomy Picture of the Day with high-resolution images
- 📅 Browse historical APODs using an intuitive date picker
- 🖼️ Gallery view of recent APODs with smooth transitions
- 📱 Fully responsive design that works on all devices
- ⚡ Built with modern technologies for optimal performance
- 🔄 Automatic caching for faster loading and reduced API calls

## 🛠️ Tech Stack

### Backend
- ☕ Java 17
- 🍃 Spring Boot 3.1.5
- ⚡ Spring WebFlux for reactive programming
- 💾 Spring Cache with Caffeine
- 🔄 Project Lombok for cleaner code
- 🌐 RESTful API design
- 🚀 Maven

### Frontend
- ⚛️ React 19 with TypeScript
- 🚀 Vite for fast development and building
- 🎨 Tailwind CSS for beautiful, responsive design
- 🔄 React Query for data fetching and caching
- 🌈 Modern UI with smooth animations
- 🔗 React Router DOM for navigation
- 📡 Axios for HTTP requests

## 📋 Prerequisites

- Java 17 or higher
- Node.js 18+ and npm 8+ or Yarn
- Maven 3.6.3 or higher
- NASA API key (free from [api.nasa.gov](https://api.nasa.gov/))

## 🚀 Getting Started

### 1. Get NASA API Key
1. Visit [api.nasa.gov](https://api.nasa.gov/)
2. Sign up for a free API key
3. Copy your API key (you'll need it in the next steps)

### 2. Backend Setup

```bash
# Navigate to backend directory
cd nasa-apod-explorer-backend

# Create .env file with your NASA API key
echo "NASA_API_KEY=your_nasa_api_key_here" > .env

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend will start on http://localhost:8080

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd nasa-apod-explorer-frontend

# Install dependencies
npm install
# or
yarn install

# Start the development server
npm run dev
# or
yarn dev
```

The frontend will be available at http://localhost:5173

## 📡 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/apod` | GET | Get today's APOD |
| `/api/apod?date=YYYY-MM-DD` | GET | Get APOD for specific date |
| `/api/apod/range?start=YYYY-MM-DD&end=YYYY-MM-DD` | GET | Get APODs in date range (max 30 days) |

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NASA_API_KEY` | Your NASA API key | (required) |
| `SERVER_PORT` | Port for the Spring Boot app | 8080 |

### Caching

The application uses Spring's Cache abstraction with Caffeine as the cache provider:
- Maximum size: 100 entries
- Time-to-live (TTL): 60 minutes
- Cache keys are based on request parameters

## 🚨 Error Handling

The application includes comprehensive error handling for:
- Invalid or missing API keys
- Rate limiting (NASA API has a limit of 1000 requests per hour)
- Invalid date formats
- Network issues
- Resource not found

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [NASA APOD API](https://api.nasa.gov/) for the amazing space images and data
- [NASA Open APIs](https://api.nasa.gov/) for providing free access to space data
- All the amazing open-source projects that made this possible
└── nasa-apod-explorer-frontend/   # React frontend
    ├── src/
    ├── public/
    ├── package.json
    └── vite.config.ts
```

## Available Scripts

### Backend
- `mvn spring-boot:run` - Start the Spring Boot application
- `mvn test` - Run tests
- `mvn clean install` - Clean and build the project

### Frontend
- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint

## API Endpoints

The backend provides the following endpoints:

- `GET /api/apod` - Get today's APOD
- `GET /api/apod?date=YYYY-MM-DD` - Get APOD for a specific date
- `GET /api/apod/random` - Get a random APOD
- `GET /api/apod/range?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD` - Get APODs in a date range

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgements

- [NASA APOD API](https://api.nasa.gov/)
- [React](https://reactjs.org/)
- [Spring Boot](https://spring.io/projects/spring-boot)
