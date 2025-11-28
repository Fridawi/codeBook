import { useEffect, useState } from "react";
import {
  DashboardCard,
  DashboardCardSkeleton,
  DashboardEmpty,
} from "../components";
import { getUserOrders } from "../services";
import useTitle from "../hooks/useTitle";

export default function DashbaordPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useTitle("Dashboard");

  useEffect(() => {
    async function fetchOrders() {
      setLoading(true);
      const data = await getUserOrders();
      setOrders(data.orders || []);
      setLoading(false);
    }

    fetchOrders();
  }, []);

  return (
    <main>
      <section>
        <p className="text-2xl text-center font-semibold dark:text-slate-100 my-10 underline underline-offset-8">
          My Dashboard
        </p>
      </section>
      <section>
        {loading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <DashboardCardSkeleton key={index} />
          ))
        ) : orders.length > 0 ? (
          orders.map((order) => <DashboardCard key={order.id} order={order} />)
        ) : (
          <DashboardEmpty />
        )}
      </section>
    </main>
  );
}
