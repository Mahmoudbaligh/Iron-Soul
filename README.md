# Iron Soul - Gym & Fitness Product Showcase

A modern, responsive product showcase website for gym and fitness equipment, built with HTML, CSS, and JavaScript.

## 🏋️ Features

### Product Showcase
- **Product Catalog**: Browse through equipment, supplements, apparel, and accessories
- **Product Details**: Detailed product pages with specifications and features
- **Search & Filter**: Advanced filtering by category, price, and rating
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### User Experience
- **Modern Design**: Clean, professional interface with smooth animations
- **Fast Navigation**: Intuitive menu system with mobile-friendly hamburger menu
- **Product Discovery**: Featured products, categories, and related product suggestions
- **Interactive Elements**: Hover effects, smooth scrolling, and dynamic content loading

### Pages Included
- **Homepage**: Hero section, featured products, categories, and company overview
- **Products**: Complete product catalog with filtering and sorting options
- **Product Details**: Individual product showcase pages
- **About**: Company story, mission, values, and team information
- **Contact**: Contact form, business information, and FAQ section

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and accessibility features
- **CSS3**: Modern styling with Flexbox, Grid, and animations
- **JavaScript**: Interactive functionality and dynamic content
- **Font Awesome**: Icons and visual elements
- **Google Fonts**: Typography (Poppins font family)

## 📁 Project Structure

```
Iron Soul/
├── index.html              # Homepage
├── products.html           # Product catalog
├── product-detail.html     # Individual product pages
├── about.html              # About us page
├── contact.html            # Contact page
├── css/
│   ├── style.css          # Main stylesheet
│   └── responsive.css     # Mobile responsiveness
├── js/
│   ├── main.js           # Main JavaScript functionality
│   └── products.js       # Product data and functions
├── images/               # Product and site images
└── README.md            # Project documentation
```

## 🚀 Getting Started

1. **Clone or Download**: Get the project files to your local machine
2. **Open in Browser**: Open `index.html` in your web browser
3. **Local Server** (Optional): For best experience, serve files through a local web server

### Running with a Local Server

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (with http-server package)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 🎨 Customization

### Adding Products
Edit the `products` array in `js/products.js` to add, modify, or remove products:

```javascript
{
    id: 17,
    name: "Your Product Name",
    price: 99.99,
    originalPrice: 129.99,
    category: "equipment", // equipment, supplements, apparel, accessories
    image: "images/products/your-product.jpg",
    rating: 4.5,
    reviews: 123,
    badge: "New",
    description: "Product description...",
    features: ["Feature 1", "Feature 2", "Feature 3"],
    inStock: true
}
```

### Styling
- **Colors**: Modify CSS custom properties in `css/style.css`
- **Fonts**: Change font imports in HTML head sections
- **Layout**: Adjust grid and flexbox properties for different layouts

### Images
Add product images to the `images/products/` directory and update the image paths in the product data.

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email support@ironsoul.com or create an issue in the project repository.

## 🙏 Acknowledgments

- Font Awesome for icons
- Google Fonts for typography
- Unsplash for placeholder images (when implemented)

---

**Iron Soul** - Forging strength, building character, transforming lives through premium fitness equipment showcase.
