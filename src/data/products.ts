import { Product } from "@/types/product";
import headphonesImg from "@/assets/product-headphones.jpg";
import headphones2Img from "@/assets/product-headphones-2.jpg";
import headphones3Img from "@/assets/product-headphones-3.jpg";
import watchImg from "@/assets/product-watch.jpg";
import watch2Img from "@/assets/product-watch-2.jpg";
import watch3Img from "@/assets/product-watch-3.jpg";
import laptopImg from "@/assets/product-laptop.jpg";
import laptop2Img from "@/assets/product-laptop-2.jpg";
import laptop3Img from "@/assets/product-laptop-3.jpg";
import cameraImg from "@/assets/product-camera.jpg";
import camera2Img from "@/assets/product-camera-2.jpg";
import camera3Img from "@/assets/product-camera-3.jpg";
import earbudsImg from "@/assets/product-earbuds.jpg";
import earbuds2Img from "@/assets/product-earbuds-2.jpg";
import earbuds3Img from "@/assets/product-earbuds-3.jpg";
import phoneImg from "@/assets/product-phone.jpg";
import phone2Img from "@/assets/product-phone-2.jpg";
import phone3Img from "@/assets/product-phone-3.jpg";

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    description: "High-fidelity audio with active noise cancellation. Enjoy crystal-clear sound with up to 30 hours of battery life.",
    price: 299.99,
    image: headphonesImg,
    category: "Audio",
    inStock: true,
    rating: 4.8,
  },
  {
    id: "2",
    name: "Minimalist Smartwatch",
    description: "Track your fitness, notifications, and more with this elegant smartwatch featuring a beautiful AMOLED display.",
    price: 399.99,
    image: watchImg,
    category: "Wearables",
    inStock: true,
    rating: 4.6,
  },
  {
    id: "3",
    name: "Ultra-Thin Laptop",
    description: "Powerful performance in a sleek aluminum body. Perfect for work and creative projects with all-day battery.",
    price: 1299.99,
    image: laptopImg,
    category: "Computers",
    inStock: true,
    rating: 4.9,
  },
  {
    id: "4",
    name: "Professional DSLR Camera",
    description: "Capture stunning photos with this professional-grade camera featuring 24MP sensor and 4K video recording.",
    price: 1899.99,
    image: cameraImg,
    category: "Photography",
    inStock: true,
    rating: 4.7,
  },
  {
    id: "5",
    name: "True Wireless Earbuds",
    description: "Premium sound quality in a compact design. Features active noise cancellation and wireless charging case.",
    price: 179.99,
    image: earbudsImg,
    category: "Audio",
    inStock: true,
    rating: 4.5,
  },
  {
    id: "6",
    name: "Flagship Smartphone",
    description: "Experience cutting-edge technology with this premium smartphone featuring stunning display and pro-grade cameras.",
    price: 999.99,
    image: phoneImg,
    category: "Mobile",
    inStock: true,
    rating: 4.8,
  },
  {
    id: "7",
    name: "ProMax Elite Smartphone",
    description: "Premium flagship with triple camera system, edge-to-edge OLED display, and 5G connectivity for ultimate performance.",
    price: 1199.99,
    image: phone2Img,
    category: "Mobile",
    inStock: true,
    rating: 4.9,
  },
  {
    id: "8",
    name: "Fold Revolution",
    description: "Revolutionary foldable smartphone with flexible AMOLED screen. Innovation meets luxury in this cutting-edge device.",
    price: 1599.99,
    image: phone3Img,
    category: "Mobile",
    inStock: true,
    rating: 4.8,
  },
  {
    id: "9",
    name: "Studio Pro Headphones",
    description: "Professional-grade over-ear headphones with exceptional clarity, premium leather padding, and studio-quality sound.",
    price: 399.99,
    image: headphones2Img,
    category: "Audio",
    inStock: true,
    rating: 4.7,
  },
  {
    id: "10",
    name: "Gaming Headset RGB Elite",
    description: "Immersive gaming experience with RGB lighting, crystal-clear microphone, and powerful bass for competitive gaming.",
    price: 179.99,
    image: headphones3Img,
    category: "Audio",
    inStock: true,
    rating: 4.5,
  },
  {
    id: "11",
    name: "Ultrabook Slim Pro",
    description: "Ultra-lightweight laptop with all-day battery life, premium aluminum finish, and powerful performance for professionals.",
    price: 1299.99,
    image: laptop2Img,
    category: "Computers",
    inStock: true,
    rating: 4.6,
  },
  {
    id: "12",
    name: "Gaming Beast RTX",
    description: "Ultimate gaming powerhouse with RTX graphics, high-refresh display, and advanced cooling for maximum performance.",
    price: 2499.99,
    image: laptop3Img,
    category: "Computers",
    inStock: true,
    rating: 4.9,
  },
  {
    id: "13",
    name: "Luxury Titan Watch",
    description: "Premium titanium smartwatch with sapphire crystal display, leather band, and advanced health tracking features.",
    price: 699.99,
    image: watch2Img,
    category: "Wearables",
    inStock: true,
    rating: 4.8,
  },
  {
    id: "14",
    name: "Sport Fitness Pro",
    description: "Rugged fitness tracker designed for athletes. Features GPS tracking, waterproof design, and extended battery life.",
    price: 249.99,
    image: watch3Img,
    category: "Wearables",
    inStock: true,
    rating: 4.6,
  },
  {
    id: "15",
    name: "Mirrorless Pro Camera",
    description: "Professional mirrorless camera with interchangeable lenses, 4K video recording, and advanced autofocus system.",
    price: 1799.99,
    image: camera2Img,
    category: "Photography",
    inStock: true,
    rating: 4.9,
  },
  {
    id: "16",
    name: "Action Cam Extreme",
    description: "Compact waterproof action camera perfect for extreme sports. Capture stunning 4K footage in any adventure.",
    price: 399.99,
    image: camera3Img,
    category: "Photography",
    inStock: true,
    rating: 4.7,
  },
  {
    id: "17",
    name: "Elite Wireless Buds Pro",
    description: "Premium noise-cancelling earbuds with spatial audio technology, wireless charging, and exceptional sound quality.",
    price: 249.99,
    image: earbuds2Img,
    category: "Audio",
    inStock: true,
    rating: 4.6,
  },
  {
    id: "18",
    name: "Sport Earbuds Fit",
    description: "Waterproof sport earbuds with secure ear hooks, powerful bass, and sweat-resistant design for active lifestyles.",
    price: 129.99,
    image: earbuds3Img,
    category: "Audio",
    inStock: true,
    rating: 4.5,
  },
];
