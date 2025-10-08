# 🎯 Actuarial Jobs Scraper

A modern, full-stack web application for scraping, managing, and searching actuarial job listings. Built with React (Frontend) and Flask (Backend), featuring automated web scraping, advanced search/filtering, and a responsive UI.

![Project Demo](https://img.shields.io/badge/Status-Active-green)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%2B%20Flask%20%2B%20MySQL-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🌟 Features

### 🔍 **Web Scraping**
- **Automated Job Scraping** from ActuaryList.com
- **Smart Search Queries** - customizable search terms
- **Real-time Progress Tracking** with status updates
- **Duplicate Detection** - avoids inserting duplicate jobs
- **Error Handling** - robust scraping with fallback mechanisms

### 💼 **Job Management**
- **Full CRUD Operations** - Create, Read, Update, Delete jobs
- **Advanced Search & Filtering** - by title, company, location, job type
- **Real-time Search** - instant results as you type
- **Tag-based Organization** - categorize jobs with custom tags
- **Pagination** - handle large job datasets efficiently

### 🎨 **Modern UI/UX**
- **Responsive Design** - works on desktop, tablet, and mobile
- **Professional Interface** - clean, modern design with Tailwind CSS
- **Interactive Components** - hover effects, animations, loading states
- **Intuitive Navigation** - separate views for regular jobs vs scraped jobs
- **Visual Feedback** - progress indicators, success/error messages

### 📊 **Data Management**
- **MySQL Database** - reliable data storage with proper relationships
- **RESTful API** - clean API endpoints for all operations
- **Data Validation** - ensures data integrity
- **Flexible Schema** - easily extensible database structure

---

## 🏗️ Architecture

```
Web Scraper Jobs/
├── backend/                 # Flask API Server
│   ├── app.py              # Main Flask application
│   ├── config.py           # Database & app configuration
│   ├── models.py           # SQLAlchemy database models
│   ├── jobs.py             # Job-related business logic
│   ├── routes/             # API route handlers
│   │   └── job_routes.py   # Job & scraping endpoints
│   ├── scraper/            # Web scraping modules
│   │   └── actuary_scraper.py  # ActuaryList.com scraper
│   └── requirements.txt    # Python dependencies
└── Frontend/
    └── actuary_scraper/    # React Frontend App
        ├── src/
        │   ├── components/ # Reusable React components
        │   ├── pages/      # Main application pages
        │   ├── api/        # API client & HTTP requests
        │   └── App.jsx     # Main React application
        └── package.json    # Node.js dependencies
```

---

## 🚀 Quick Start

### 📋 Prerequisites

- **Python 3.8+** - Backend runtime
- **Node.js 16+** - Frontend runtime  
- **MySQL 8.0+** - Database server
- **Chrome Browser** - Required for web scraping
- **Git** - Version control

### 🔧 Installation

#### 1️⃣ **Clone the Repository**
```bash
git clone https://github.com/Burhan-Ameer/actuarial-jobs-scraper.git
cd actuarial-jobs-scraper
```

#### 2️⃣ **Database Setup**
```sql
-- Create MySQL database
CREATE DATABASE job_scrapper;

-- Import the schema (optional - app will create tables automatically)
mysql -u root -p job_scrapper < backend/db.sql
```

#### 3️⃣ **Backend Setup**
```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Set environment variables (optional)
set MYSQL_HOST=localhost
set MYSQL_USER=root
set MYSQL_PASSWORD=your_password
set MYSQL_DB=job_scrapper

# Run the Flask server
python app.py
```

#### 4️⃣ **Frontend Setup**
```bash
# Navigate to frontend directory
cd Frontend/actuary_scraper

# Install Node.js dependencies
npm install

# Start the development server
npm run dev
```

#### 5️⃣ **Access the Application**
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Documentation**: Available via endpoint exploration

---

## 🔗 API Endpoints

### 📄 **Job Management**
- `GET /jobs` - Fetch all jobs (with filtering)
- `GET /jobs/<id>` - Get specific job details
- `POST /jobs` - Create a new job
- `PUT /jobs/<id>` - Update existing job
- `DELETE /jobs/<id>` - Delete a job

### 🔍 **Scraping**
- `POST /scrape-actuary` - Trigger job scraping
- `GET /actuary-jobs` - Get scraped jobs data

### 📊 **Query Parameters**
```
GET /jobs?job_type=full-time&location=New York&sort=-posting_date&limit=10
```

### 📝 **Request/Response Examples**

**Create Job:**
```json
POST /jobs
{
  "title": "Senior Actuary",
  "company": "Insurance Corp",
  "location": "New York, NY",
  "job_type": "full-time",
  "tags": ["actuarial", "senior", "insurance"]
}
```

**Scrape Jobs:**
```json
POST /scrape-actuary
{
  "q": "actuarial analyst"
}
```

---

## 🛠️ Tech Stack

### **Frontend** 
- **React 18** - Modern UI framework
- **Vite 5** - Fast build tool and dev server
- **React Router 6** - Client-side routing
- **Tailwind CSS 4** - Utility-first styling
- **Lucide React** - Beautiful icon library
- **Axios** - HTTP client for API requests

### **Backend**
- **Flask** - Lightweight Python web framework
- **SQLAlchemy** - Database ORM
- **MySQL Connector** - Database connection
- **Flask-CORS** - Cross-origin resource sharing
- **Selenium** - Web scraping automation
- **WebDriver Manager** - Automatic driver management

### **Database**
- **MySQL 8.0+** - Relational database
- **Structured Schema** - Jobs, tags, and metadata

### **DevOps & Tools**
- **Git** - Version control
- **Chrome WebDriver** - Automated browser testing
- **Environment Variables** - Configuration management

---

## 📱 Application Pages

### 🏠 **Job Listings** (`/jobs`)
- **Search Bar** - Real-time job search across all fields
- **Advanced Filters** - Filter by job type, location, sort order
- **Job Cards** - Preview cards with essential job information
- **Pagination** - Navigate through large job datasets
- **Quick Actions** - Add new jobs, view scraped jobs

### 🔍 **Scraped Jobs** (`/scraped-jobs`)
- **Scraping Interface** - Input search terms and trigger scraping
- **Progress Tracking** - Real-time status updates during scraping
- **Results Display** - View newly scraped job listings
- **Search & Filter** - Same powerful filtering as main jobs page
- **Visual Indicators** - Green theme to distinguish scraped content

### ✏️ **Job Form** (`/jobs/new`, `/jobs/:id/edit`)
- **Rich Form** - Complete job information input
- **Validation** - Client-side and server-side validation
- **Tag Management** - Add/remove job tags dynamically
- **Preview Mode** - See how the job will appear before saving

### 📄 **Job Detail** (`/jobs/:id`)
- **Complete Information** - Full job details and metadata
- **Action Buttons** - Edit, delete, or share job listings
- **Related Jobs** - Suggestions based on tags and company
- **External Links** - Direct links to original job postings

---

## ⚙️ Configuration

### 🔧 **Backend Configuration** (`backend/config.py`)
```python
# Database Settings
MYSQL_HOST = 'localhost'
MYSQL_PORT = 3306
MYSQL_USER = 'root'
MYSQL_PASSWORD = 'your_password'
MYSQL_DB = 'job_scrapper'

# Flask Settings
SECRET_KEY = 'your_secret_key'
DEBUG = True
```

### 🎯 **Frontend Configuration** (`Frontend/actuary_scraper/src/api/client.js`)
```javascript
const API_BASE = 'http://127.0.0.1:5000'  // Backend URL
const TIMEOUT = 120000  // 2 minutes for scraping operations
```

### 🌍 **Environment Variables**
Create a `.env` file in the backend directory:
```env
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DB=job_scrapper
SECRET_KEY=your_super_secret_key
DEBUG=True
```

---

## 🤖 Web Scraping Details

### 🎯 **Target Website**
- **Primary Source**: ActuaryList.com
- **Job Categories**: All actuarial positions
- **Update Frequency**: On-demand via user trigger

### 🔧 **Scraping Technology**
- **Selenium WebDriver** - Browser automation
- **Chrome Headless** - Runs without UI for performance
- **Smart Selectors** - Multiple fallback strategies for element detection
- **Error Recovery** - Handles website changes gracefully

### 📊 **Data Extraction**
- **Job Title** - Position name and level
- **Company** - Employer information
- **Location** - Job location (remote, city, state)
- **Job Type** - Full-time, part-time, contract, etc.
- **Posting Date** - When the job was posted
- **Tags** - Automatically extracted keywords
- **Direct Link** - Link to original job posting

### 🛡️ **Anti-Detection**
- **Human-like Behavior** - Random delays and realistic interactions
- **User Agent Rotation** - Mimics real browser requests
- **Respectful Scraping** - Reasonable delays between requests

---

## 🔒 Security & Best Practices

### 🛡️ **Security Measures**
- **Environment Variables** - Sensitive data not in source code
- **SQL Injection Protection** - SQLAlchemy ORM with parameterized queries
- **CORS Configuration** - Proper cross-origin request handling
- **Input Validation** - Both client and server-side validation

### 📝 **Code Quality**
- **Modular Architecture** - Separation of concerns
- **Error Handling** - Comprehensive error management
- **Logging** - Detailed logging for debugging
- **Documentation** - Inline comments and documentation

### 🚀 **Performance Optimization**
- **Database Indexing** - Optimized queries
- **Lazy Loading** - Load data only when needed
- **Caching** - Frontend caching for better UX
- **Pagination** - Handle large datasets efficiently

---

## 🐛 Troubleshooting

### ❌ **Common Issues**

#### **"Scraper not finding jobs"**
```bash
# Solution 1: Update Chrome
# Make sure you have the latest Chrome browser installed

# Solution 2: Check website accessibility
# Verify ActuaryList.com is accessible from your network

# Solution 3: Check logs
# Look at console output for specific error messages
```

#### **"Database connection failed"**
```bash
# Solution 1: Verify MySQL is running
sudo systemctl status mysql  # Linux
net start mysql             # Windows

# Solution 2: Check credentials
# Verify MYSQL_USER, MYSQL_PASSWORD in config.py

# Solution 3: Test connection
mysql -u root -p job_scrapper
```

#### **"Frontend can't connect to backend"**
```bash
# Solution 1: Check backend is running
# Make sure Flask server is running on port 5000

# Solution 2: Check CORS settings
# Verify CORS is enabled in Flask app

# Solution 3: Check API base URL
# Verify API_BASE in frontend/src/api/client.js
```

#### **"Scraping timeout errors"**
```bash
# Solution 1: Increase timeout
# Already set to 2 minutes, but can be increased in client.js

# Solution 2: Check internet connection
# Ensure stable internet for web scraping

# Solution 3: Run in non-headless mode
# Temporarily disable headless mode for debugging
```

---

## 📈 Future Enhancements

### 🎯 **Planned Features**
- [ ] **Multiple Job Sites** - Expand beyond ActuaryList.com
- [ ] **Job Alerts** - Email notifications for new matching jobs
- [ ] **Advanced Analytics** - Job market trends and insights
- [ ] **User Authentication** - Personal job lists and preferences
- [ ] **Export Features** - PDF/Excel export of job listings
- [ ] **Job Application Tracking** - Track application status
- [ ] **Company Profiles** - Detailed company information
- [ ] **Salary Insights** - Compensation data and trends

### 🔧 **Technical Improvements**
- [ ] **Docker Containers** - Easy deployment with Docker
- [ ] **CI/CD Pipeline** - Automated testing and deployment
- [ ] **API Rate Limiting** - Prevent abuse and ensure stability
- [ ] **Caching Layer** - Redis for improved performance
- [ ] **Real-time Updates** - WebSocket connections for live updates
- [ ] **Mobile App** - React Native mobile application
- [ ] **Cloud Deployment** - AWS/GCP deployment guides

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

### 🔧 **Development Setup**
1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Add tests for new functionality
5. Commit changes: `git commit -m "Add feature"`
6. Push to branch: `git push origin feature-name`
7. Submit a Pull Request

### 📝 **Contribution Guidelines**
- Follow existing code style and conventions
- Add comments for complex logic
- Update documentation for new features
- Test changes thoroughly before submitting
- Write clear commit messages

### 🐛 **Bug Reports**
- Use GitHub Issues for bug reports
- Include steps to reproduce
- Provide system information (OS, browser, versions)
- Include relevant error messages and logs

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Burhan Ameer**
- GitHub: [@Burhan-Ameer](https://github.com/Burhan-Ameer)
- Email: [Your Email]
- LinkedIn: [Your LinkedIn]

---

## 🙏 Acknowledgments

- **ActuaryList.com** - Job data source
- **React Community** - Frontend framework and ecosystem
- **Flask Community** - Backend framework and extensions
- **Tailwind CSS** - Styling framework
- **Selenium** - Web scraping automation

---

## 📞 Support

If you encounter any issues or have questions:

1. **Check Documentation** - Review this README and inline comments
2. **Search Issues** - Look through existing GitHub issues
3. **Create Issue** - Submit a new issue with detailed information
4. **Contact Developer** - Reach out via email or LinkedIn

---

## 🎯 Project Status

**Current Version**: 1.0.0  
**Status**: Active Development  
**Last Updated**: October 2025

### 📊 **Recent Updates**
- ✅ Complete frontend redesign with modern UI
- ✅ Enhanced scraping with better error handling
- ✅ Advanced search and filtering capabilities
- ✅ Responsive design for all devices
- ✅ Improved API with comprehensive endpoints

---


