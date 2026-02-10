# OpticVision - Premium Eyewear E-commerce

A modern e-commerce React application for selling premium optics and eyewear, featuring a sleek black and white theme.

## Features

- 🎨 **Black & White Theme** - Modern, minimalist design
- 🛍️ **Product Catalog** - Browse through 8 premium eyewear products
- 🔍 **Product Details** - Detailed product pages with features and specifications
- 🛒 **Shopping Cart** - Add, remove, and manage cart items
- 💾 **Persistent Cart** - Cart data saved to localStorage
- 📱 **Responsive Design** - Works seamlessly on all devices
- 🖼️ **Unsplash Images** - High-quality product images
- 🔄 **Category Filtering** - Filter products by Sunglasses or Eyeglasses

## Product Categories

- **Sunglasses** - UV protection, polarized lenses, stylish designs
- **Eyeglasses** - Blue light filter, anti-reflective coating, modern frames

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/         # Reusable components
│   ├── Header.js      # Navigation header with cart badge
│   ├── Header.css
│   ├── ProductCard.js # Product card component
│   └── ProductCard.css
├── pages/             # Page components
│   ├── Home.js        # Home page with product grid
│   ├── Home.css
│   ├── ProductDetail.js # Product detail page
│   ├── ProductDetail.css
│   ├── Cart.js        # Shopping cart page
│   └── Cart.css
├── data/              # Static data
│   └── products.js    # Product catalog
├── App.js             # Main app component with routing
├── App.css
├── index.js           # App entry point
└── index.css          # Global styles
```

## Features in Detail

### Shopping Cart
- Add products to cart from any page
- Update quantities directly in cart
- Remove items from cart
- Real-time total calculation
- Free shipping on orders over $100
- Automatic tax calculation (8%)

### Product Catalog
Includes 8 premium products:
1. Classic Black Frame Sunglasses
2. Modern Square Glasses
3. Aviator Sunglasses
4. Round Vintage Frame
5. Sport Sunglasses
6. Cat Eye Frames
7. Minimalist Rimless
8. Wayfarer Classic

### Design Theme
- Primary Color: Black (#000000)
- Secondary Color: White (#FFFFFF)
- Accent Color: Gray (#666666)
- Modern, minimalist aesthetic
- Clean typography
- High contrast for readability

## Technologies Used

- React 18
- React Router DOM v6
- CSS3 (Flexbox & Grid)
- LocalStorage API
- Unsplash for images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for educational purposes.

## Author

Created with ❤️ for Assignment4
