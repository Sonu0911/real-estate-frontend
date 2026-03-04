# 🏠 PrimeEstate - Frontend

Premium Real Estate Platform - React Frontend

## 🚀 Features

- 🏘️ Browse Properties with Advanced Filters
- 🔐 Multi-role Authentication (Buyer, Seller, Admin)
- ❤️ Favorites System
- 📅 Appointment Booking
- 📱 Fully Responsive Design
- 🎨 Modern UI with Tailwind CSS

## 🛠️ Tech Stack

- **Frontend Framework:** React 18
- **State Management:** Redux Toolkit
- **Routing:** React Router v6
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Notifications:** React Toastify
- **Icons:** React Icons (Feather Icons)

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running on http://localhost:5000

## ⚙️ Installation
```bash
# Install dependencies
npm install

# Create .env file
# Add: REACT_APP_API_URL=http://localhost:5000/api

# Start development server
npm start
```

## 🌐 Available Routes

### Public Routes
- `/` - Home page
- `/properties` - Browse all properties
- `/properties/:id` - Property details
- `/login` - User login
- `/register` - User registration

### Protected Routes (Buyer)
- `/dashboard` - Buyer dashboard
- `/favorites` - Saved properties
- `/appointments` - My appointments

### Protected Routes (Seller)
- `/seller/dashboard` - Seller dashboard
- `/seller/properties` - My properties
- `/seller/appointments` - Property appointments

### Protected Routes (Admin)
- `/admin/dashboard` - Admin panel
- `/admin/users` - User management
- `/admin/properties` - Property approvals

## 🎨 Features Overview

### For Buyers 🛒
- Browse verified properties
- Advanced search filters (city, price, type, config)
- Save favorite properties
- Book property appointments
- View appointment status

### For Sellers 🏗️
- List properties after payment & approval
- Manage property listings
- View appointment requests
- Track property statistics

### For Admins 🔐
- Approve/reject sellers
- Approve/reject properties
- View platform statistics
- User management

## 📦 Build for Production
```bash
# Create optimized build
npm run build

# Build folder will be created with production files
```

## 🔧 Environment Variables
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_BASE_URL=http://localhost:5000
```

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly UI elements
- Mobile navigation menu

## 🎯 Key Components

### Common Components
- `Navbar` - Responsive navigation with role-based menu
- `Footer` - Site footer with links
- `Loading` - Loading spinner component

### Property Components
- `PropertyCard` - Property listing card
- `PropertyGrid` - Properties grid layout
- `PropertyFilters` - Search and filter sidebar

### Auth Components
- `ProtectedRoute` - Route authentication guard
- `LoginForm` - User login
- `RegisterForm` - User registration

## 🐛 Known Issues

- File upload preview not implemented
- Real-time notifications pending
- Payment gateway integration pending (currently mocked)

## 🚀 Future Enhancements

- [ ] Real payment gateway integration (Razorpay/Stripe)
- [ ] Real-time chat between buyer and seller
- [ ] Email/SMS notifications
- [ ] Google Maps integration
- [ ] Property comparison feature
- [ ] Reviews and ratings
- [ ] Advanced analytics dashboard

## 👨‍💻 Development
```bash
# Start dev server
npm start

# Run tests
npm test

# Check for updates
npm outdated

# Update dependencies
npm update
```

## 📄 License

This project is for educational/portfolio purposes.

## 👤 Author

**Rushikesh Galchelwar**
- GitHub: [@rushiv0911](https://github.com/rushiv0911)
- LinkedIn: [rushikeshgalchelwar](https://linkedin.com/in/rushikeshgalchelwar)

## 🙏 Acknowledgments

- React Team
- Tailwind CSS
- Redux Toolkit
- React Icons

---

**Built with ❤️ using React & Tailwind CSS**