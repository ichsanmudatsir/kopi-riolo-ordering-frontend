import React from "react";
import Invoice from "./invoice";
import { useStateValue } from "../context/StateProvider";

const InvoicePage = () => {
  const [{ cartItems, orderId, tableId }] = useStateValue();

  const totalPrice = cartItems.reduce(function (accumulator, item) {
    return accumulator + item.qty * item.price;
  }, 0);

  return (
    <div>
      {/* <h1 className="h-4 font-bold text-left text-black mb-2">Invoice</h1> */}
      <Invoice cartItems={cartItems} total={totalPrice} orderId={orderId} tableId={tableId} />
    </div>
  );
};

export default InvoicePage;
