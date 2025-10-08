# Actuary Scraper Frontend

A modern React (Vite) single-page application that integrates with the Flask backend to provide comprehensive CRUD operations for job listings and an intuitive UI to trigger web scraping.

## Features

- 🎨 **Modern UI/UX** - Clean, professional design with Tailwind CSS
- 🔍 **Advanced Filtering** - Filter jobs by type, location, and sort options
- 📊 **Job Management** - Create, read, update, and delete job listings
- 🤖 **Web Scraping** - Integrated scraper for actuarial job sites
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🎯 **Professional Icons** - Lucide React icons throughout
- 🏷️ **Smart Tags** - Tag-based job categorization
- 📄 **Pagination** - Efficient data browsing

## Quick Start

1. **Navigate to the frontend folder:**
```bash
cd "c:\Users\burha\OneDrive\Desktop\Web Scraper Jobs\Frontend\actuary_scraper"
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment:**
Create a `.env` file in the project root:
```env
VITE_API_BASE_URL=http://127.0.0.1:5000
```

4. **Start the development server:**
```bash
npm run dev
```

5. **Open your browser:**
Navigate to `http://localhost:5173`

## Technology Stack

- **Framework**: React 18 with Vite 5
- **Styling**: Tailwind CSS 4 with custom design system
- **Icons**: Lucide React for consistent iconography
- **Routing**: React Router v6
- **HTTP Client**: Axios with interceptors
- **Typography**: Inter font family
- **Build Tool**: Vite with hot module replacement

## UI Components

### Reusable Components
- **JobCard** - Modern job listing cards with hover effects
- **FiltersBar** - Advanced filtering and search interface
- **Pagination** - Professional pagination with page controls
- **ConfirmModal** - Elegant confirmation dialogs
- **TagChip** - Color-coded tag system
- **Spinner** - Loading indicators with smooth animations

### Pages
- **JobsList** - Main dashboard with filtering and scraping
- **JobDetail** - Detailed job view with actions
- **JobForm** - Create/edit forms with validation

## API Integration

The frontend seamlessly integrates with the Flask backend through:

- **GET /jobs** - Fetch job listings with filtering/pagination
- **GET /jobs/:id** - Get individual job details  
- **POST /jobs** - Create new job listings
- **PUT /jobs/:id** - Update existing jobs
- **DELETE /jobs/:id** - Remove job listings
- **POST /scrape-actuary** - Trigger web scraping

## Design System

### Colors
- **Primary**: Blue color palette (#2563eb)
- **Success**: Green for positive actions
- **Warning**: Yellow/amber for cautions
- **Error**: Red for destructive actions
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300-900 available
- **Responsive**: Fluid typography scaling

### Spacing & Layout
- **Grid System**: CSS Grid and Flexbox
- **Responsive**: Mobile-first approach
- **Container**: Max-width with centered content
- **Shadows**: Subtle elevation system

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API URL | `http://127.0.0.1:5000` |
| `REACT_APP_API_BASE_URL` | Alternative API URL | `http://127.0.0.1:5000` |

## File Structure

```
src/
├── api/
│   └── client.js          # Axios HTTP client
├── components/
│   ├── JobCard.jsx        # Job listing cards
│   ├── FiltersBar.jsx     # Search and filter UI
│   ├── Pagination.jsx     # Page navigation
│   ├── ConfirmModal.jsx   # Confirmation dialogs
│   ├── TagChip.jsx        # Tag components
│   └── Spinner.jsx        # Loading indicators
├── pages/
│   ├── JobsList.jsx       # Main job dashboard
│   ├── JobDetail.jsx      # Job detail view
│   └── JobForm.jsx        # Create/edit forms
├── App.jsx                # Main app component
├── main.jsx               # React entry point
└── styles.css             # Tailwind imports
```

## Features in Detail

### Job Management
- Create new job listings with comprehensive forms
- Edit existing jobs with pre-populated data
- Delete jobs with confirmation prompts
- View detailed job information with professional layout

### Filtering & Search
- Filter by job type (full-time, part-time, contract, remote)
- Location-based filtering with text search
- Sort by posting date, title (ascending/descending)
- Real-time filter application

### Web Scraping Integration
- Search-based scraping with custom queries
- Real-time feedback on scraping progress
- Automatic job insertion with duplicate detection
- Results summary with success/failure counts

### Responsive Design
- Mobile-optimized layouts
- Touch-friendly interactive elements
- Adaptive grid systems
- Accessible navigation patterns

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

The codebase follows modern React patterns:
- Functional components with hooks
- Clean separation of concerns
- Consistent error handling
- Accessible UI components
- Performance optimizations

## Notes

- The app expects the Flask backend to be running on port 5000
- CORS is configured on the backend for cross-origin requests
- All API responses are handled with proper error states
- Loading states provide user feedback for all async operations
