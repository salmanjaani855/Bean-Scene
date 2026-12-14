import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Coupon from "@/models/Coupon";

const products = [
  { name: "Cappuccino", description: "Coffee 50% | Milk 50%", price: 8.5, image: "/images/cappuccino.jpg" },
  { name: "Chai Latte", description: "Tea 60% | Milk 40%", price: 7.5, image: "/images/chai-latte.jpg" },
  { name: "Macchiato", description: "Coffee 80% | Milk 20%", price: 9, image: "/images/macchiato.jpg" },
  { name: "Espresso", description: "Coffee 100%", price: 6.5, image: "/images/espresso.jpg" },
];

const coupons = [
  { code: "WELCOME10", type: "percent", value: 10 },
  { code: "BEAN5", type: "fixed", value: 5, minOrder: 20 },
];

// ✅ Fill an empty database with the menu and two starter coupons
export async function seedData() {
  await connectDB();
  if ((await Product.countDocuments()) === 0) await Product.insertMany(products);
  if ((await Coupon.countDocuments()) === 0) await Coupon.insertMany(coupons);
}
