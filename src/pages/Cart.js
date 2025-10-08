import { CartEmpty, CartList } from "../components/";
import { useCart } from "../context";
import useTitle from "../hooks/useTitle";

export default function Cart() {
  const { cartLength } = useCart();
  useTitle(`Cart ( ${cartLength} ) `);

  return <main>{cartLength > 0 ? <CartList /> : <CartEmpty />}</main>;
}
