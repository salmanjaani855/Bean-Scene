import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Coupon from "@/models/Coupon";
import User from "@/models/User";
import Subscriber from "@/models/Subscriber";
import PageHeader from "@/components/PageHeader";
import AdminOrders from "@/components/admin/AdminOrders";
import CouponManager from "@/components/admin/CouponManager";

export const metadata = { title: "Admin – Bean Scene" };

export default async function AdminPage() {
  const user = await getUser();
  if (!user) redirect("/login?redirect=/admin");
  if (user.role !== "admin") redirect("/");

  await connectDB();
  const [orders, coupons, userCount, subscriberCount] = await Promise.all([
    Order.find().populate("user", "name email").sort({ createdAt: -1 }).lean(),
    Coupon.find().sort({ createdAt: -1 }).lean(),
    User.countDocuments(),
    Subscriber.countDocuments(),
  ]);

  const revenue = orders.filter((o) => o.status !== "cancelled").reduce((sum, o) => sum + o.total, 0);

  const stats = [
    { label: "Orders", value: orders.length },
    { label: "Revenue", value: `$${revenue.toFixed(2)}` },
    { label: "Customers", value: userCount },
    { label: "Subscribers", value: subscriberCount },
  ];

  return (
    <>
      <PageHeader title="Admin Dashboard" subtitle="Manage orders and coupons" />
      <main className="page-body container">
        <div className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <span>{s.label}</span>
              <strong>{s.value}</strong>
            </div>
          ))}
        </div>

        <section className="admin-section">
          <h2>Orders</h2>
          <AdminOrders orders={JSON.parse(JSON.stringify(orders))} />
        </section>

        <section className="admin-section">
          <h2>Coupons</h2>
          <CouponManager coupons={JSON.parse(JSON.stringify(coupons))} />
        </section>
      </main>
    </>
  );
}
