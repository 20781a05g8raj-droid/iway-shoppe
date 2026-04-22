# 🛍️ IwayShoppe - Luxury E-Commerce Website

## 📌 Project Overview
**IwayShoppe** is a fully animated, luxury-level e-commerce website inspired by Flipkart and Amazon, featuring stunning 3D effects, glassmorphism, parallax scrolling, and premium animations throughout. The website provides a premium shopping experience with modern UI/UX.

## 🎯 Project Goals
- Create a premium, luxury shopping experience
- Implement 3D effects and animations everywhere
- Build a fully responsive website (mobile, tablet, desktop)
- Use public CDN URLs for all images (runs locally without issues)
- Provide Flipkart/Amazon-style functionality with enhanced aesthetics

## ✨ Key Features Implemented

### 🎨 Visual & Animation Features
- ✅ **3D Rotating Cube Loader** - Eye-catching intro loading screen
- ✅ **Glassmorphism Effects** - Frosted glass look on floating cards
- ✅ **Parallax Mouse Movement** - Shapes react to mouse position
- ✅ **3D Tilt Effect on Cards** - Product cards tilt on mouse hover
- ✅ **Image Switching Animation** - Products show alternate image on hover
- ✅ **Flip Card 3D Effect** - Category cards rotate on hover
- ✅ **Gradient Text Animation** - Animated gradient colors
- ✅ **Floating Shapes** - Background animated decorative elements
- ✅ **Shine Effect** - Sweeping light effect on buttons
- ✅ **Ripple Effect** - Click animations on buttons
- ✅ **Smooth Scroll** - Animated page scrolling
- ✅ **AOS Animations** - Scroll-triggered animations
- ✅ **Scroll Progress Bar** - Top progress indicator

### 🛒 E-Commerce Features
- ✅ **Hero Carousel** - 3-slide auto-playing hero with Swiper.js
- ✅ **Mega Menu Navigation** - Multi-column category dropdown
- ✅ **Product Cards** - Detailed with ratings, prices, badges, actions
- ✅ **Quick View Modal** - Full product detail in modal overlay
- ✅ **Cart Sidebar** - Slide-in cart with quantity controls
- ✅ **Wishlist Toggle** - Heart icon with state change
- ✅ **Flash Sale Countdown** - Real-time 3-day countdown timer
- ✅ **Filter Tabs** - Category-based product filtering
- ✅ **LocalStorage Persistence** - Cart & countdown persist
- ✅ **Toast Notifications** - Action feedback messages
- ✅ **Search Bar** - With category dropdown & trending suggestions
- ✅ **Testimonials Slider** - Customer reviews with Swiper
- ✅ **Newsletter Subscription** - Email capture with rewards
- ✅ **Back to Top Button** - Appears after scrolling
- ✅ **WhatsApp Float Button** - With pulse animation

### 📱 Responsive Design
- ✅ Fully responsive on Mobile (600px and below)
- ✅ Optimized for Tablet (600-900px)
- ✅ Desktop layout (900-1100px)
- ✅ Large screens (1100px+)

### 🎭 Sections Included
1. **Announcement Bar** - Scrolling marquee with offers
2. **Top Header** - Contact info, language, currency
3. **Main Header** - Logo, search bar, account/wishlist/cart
4. **Category Navigation** - With mega menu
5. **Hero Banner** - 3D animated carousel
6. **Features Strip** - Shipping, returns, security badges
7. **Popular Categories** - 6 animated category cards
8. **Flash Sale Banner** - With countdown timer
9. **Latest Products** - 8 products with filters
10. **Promo Banners** - Big & small promotional sections
11. **Bestsellers** - Top-rated products
12. **Brands Marquee** - Scrolling partner brands
13. **Week Deals** - Exclusive deal products
14. **Customer Testimonials** - Sliding review cards
15. **Newsletter** - Subscribe with 10% OFF offer
16. **Footer** - Multi-column with social, payments, apps

## 📂 Project Structure
```
├── index.html              # Main homepage
├── css/
│   ├── style.css          # Main styling
│   ├── animations.css     # Animation keyframes
│   └── responsive.css     # Media queries
├── js/
│   ├── main.js            # Core JavaScript
│   └── products.js        # Product data
└── README.md              # Documentation
```

## 🚀 Functional URI Paths
- `/` or `/index.html` - Homepage with all sections
- `#hero` - Hero banner section
- `#categories` - Popular categories
- `#products` - Latest products grid

## 🎨 Color Theme (Pink + Purple Luxury)
- **Primary**: `#ff2e63` (Pink)
- **Secondary**: `#7209b7` (Purple)
- **Accent**: `#f72585` (Hot Pink)
- **Gold**: `#ffd700`
- **Background**: Light gradient from white to pink-purple

## 🛠️ Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Custom properties, flexbox, grid, animations
- **JavaScript (Vanilla)** - All interactivity
- **Swiper.js 11** - Carousels & sliders
- **AOS 2.3.4** - Scroll animations
- **Font Awesome 6.5.1** - Icons
- **Google Fonts** - Poppins + Playfair Display
- **LocalStorage API** - Data persistence

## 📦 External Libraries (via CDN)
All libraries load from CDN (jsdelivr), no local installation needed:
- `swiper-bundle.min.css` & `swiper-bundle.min.js`
- `aos.css` & `aos.js`
- `fontawesome/all.min.css`
- Google Fonts (Poppins, Playfair Display)

## 🖼️ Image Sources
All product images are from **Unsplash** (free CDN):
- High-quality photos (600px optimized)
- No authentication needed
- Works offline once cached
- Multiple variations for hover effects

## 💾 Data Structure
Products stored as JavaScript objects in `js/products.js`:
```javascript
{
  id: Number,
  title: String,
  category: String,
  price: Number,
  originalPrice: Number,
  discount: Number,
  rating: Number,
  reviews: Number,
  badge: String,
  image: String,
  imageAlt: String,  // For hover effect
  features: Array
}
```

### Cart Storage (LocalStorage)
- Key: `iwayshoppe_cart`
- Value: Array of cart items with id, title, price, image, quantity

### Flash Sale (LocalStorage)
- Key: `iwayshoppe_flashsale_end`
- Value: Timestamp when sale ends

## 🎯 Features Not Yet Implemented
- [ ] Individual product detail pages (separate HTML pages)
- [ ] User login/signup functionality
- [ ] Payment gateway integration
- [ ] Actual order placement system
- [ ] Admin dashboard
- [ ] Product reviews submission
- [ ] Address management
- [ ] Order tracking page
- [ ] Multi-language support (UI ready, not connected)
- [ ] Dark mode toggle

## 🔮 Recommended Next Steps
1. **Product Detail Pages** - Create individual product.html pages
2. **Category Pages** - Separate HTML for each category
3. **Authentication** - Login/Register forms with validation
4. **Checkout Flow** - Multi-step checkout process
5. **Order History** - User's past orders page
6. **Dark Mode** - Toggle theme option
7. **Backend Integration** - Connect to RESTful Table API for real data
8. **Product Search** - Implement search functionality
9. **Pagination** - For product lists
10. **Related Products** - Algorithm on detail pages

## 🌟 Highlights
- **100% Responsive** - Perfect on all devices
- **No Build Tools** - Pure HTML/CSS/JS, runs anywhere
- **Zero Dependencies (Local)** - Only CDN libraries
- **Fast Loading** - Optimized images & lazy loading
- **Accessible** - Semantic HTML & ARIA labels
- **SEO Ready** - Meta tags included
- **Professional Design** - Luxury feel throughout
- **Smooth Animations** - 60fps performance

## 📞 Support & Contact
Website sections:
- **Phone**: +91 98765 43210
- **Email**: care@iwayshoppe.com
- **Address**: 123, Premium Plaza, Mumbai, India - 400001

## 🚀 Deployment
To deploy this website live, go to the **Publish tab** in your workspace for one-click deployment.

---

**© 2026 IwayShoppe** - Designed with ❤️ for Premium Shopping Experience.
