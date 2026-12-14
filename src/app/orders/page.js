import Link from "next/link";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import PageHeader from "@/components/PageHeader";
import OrderCard from "@/components/OrderCard";

export const metadata = { title: "My Orders – Bean Scene" };

export default async function OrdersPage() {
  const user = await getUser();
  if (!user) redirect("/login?redirect=/orders");

  await connectDB();
  const orders = await Order.find({ user: user._id }).sort({ createdAt: -1 }).lean();
  // turn ObjectIds and Dates into plain strings so they can go to a client component
  const plainOrders = JSON.parse(JSON.stringify(orders));

  return (
    <>
      <PageHeader title="My Orders" subtitle="Track your coffee orders" />
      <main className="page-body container narrow">
        {plainOrders.length === 0 ? (
          <div className="empty-state">
            <h2>No orders yet</h2>
            <p>Your first cup is just a click away.</p>
            <Link href="/#menu" className="btn">Order Now</Link>
          </div>
        ) : (
          plainOrders.map((order) => <OrderCard key={order._id} order={order} />)
        )}
      </main>
    </>
  );
}
