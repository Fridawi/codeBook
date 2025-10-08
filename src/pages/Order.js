import { useLocation } from "react-router-dom";
import { OrderSuccess, OrderFail } from "../components";
import useTitle from "../hooks/useTitle";

export default function Order() {
  const { state } = useLocation();
  useTitle("Order Summary");
  return (
    <main>
      {state?.status ? <OrderSuccess data={state.data} /> : <OrderFail />}
    </main>
  );
}
