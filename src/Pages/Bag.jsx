
import { useState } from "react";
import { useShop } from "../context/ShopContext";
import { Link } from "react-router-dom";

export default function Bag() {
  const {
    bag,
    removeFromBag,
    increaseQuantity,
    decreaseQuantity,
  } = useShop();

  const [showCheckout, setShowCheckout] = useState(false);
  const [payment, setPayment] = useState("COD");

  const [address, setAddress] = useState({
    name: "",
    mobile: "",
    pincode: "",
    city: "",
    fullAddress: "",
  });

  const subtotal = bag.reduce(
    (sum, product) =>
      sum + Number(product.price) * (product.quantity || 1),
    0
  );

  const delivery = subtotal === 0 || subtotal >= 999 ? 0 : 99;
  const total = subtotal + delivery;

  const handleOrder = (e) => {
    e.preventDefault();

    if (bag.length === 0) {
      alert("Your bag is empty!");
      return;
    }

    alert("Order details submitted successfully! Backend connection is required to confirm your order.");
  };

  // CHECKOUT PAGE
  if (showCheckout) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">

          <button
            onClick={() => setShowCheckout(false)}
            className="mb-6 font-bold text-pink-600"
          >
            ← BACK TO BAG
          </button>

          <h1 className="mb-8 text-3xl font-bold text-gray-800">
            CHECKOUT
          </h1>

          <form
            onSubmit={handleOrder}
            className="grid gap-6 md:grid-cols-3"
          >

            {/* DELIVERY ADDRESS */}
            <div className="space-y-6 md:col-span-2">

              <div className="rounded-lg bg-white p-6 shadow-sm">

                <h2 className="mb-6 text-xl font-bold">
                  1. DELIVERY ADDRESS
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">

                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    value={address.name}
                    onChange={(e) =>
                      setAddress({
                        ...address,
                        name: e.target.value,
                      })
                    }
                    className="rounded border p-3"
                  />

                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    pattern="[0-9]{10}"
                    required
                    value={address.mobile}
                    onChange={(e) =>
                      setAddress({
                        ...address,
                        mobile: e.target.value,
                      })
                    }
                    className="rounded border p-3"
                  />

                  <input
                    type="text"
                    placeholder="PIN Code"
                    pattern="[0-9]{6}"
                    required
                    value={address.pincode}
                    onChange={(e) =>
                      setAddress({
                        ...address,
                        pincode: e.target.value,
                      })
                    }
                    className="rounded border p-3"
                  />

                  <input
                    type="text"
                    placeholder="City"
                    required
                    value={address.city}
                    onChange={(e) =>
                      setAddress({
                        ...address,
                        city: e.target.value,
                      })
                    }
                    className="rounded border p-3"
                  />

                  <textarea
                    placeholder="House No, Street, Area, Full Address"
                    required
                    value={address.fullAddress}
                    onChange={(e) =>
                      setAddress({
                        ...address,
                        fullAddress: e.target.value,
                      })
                    }
                    className="min-h-28 rounded border p-3 sm:col-span-2"
                  />

                </div>
              </div>

              {/* PAYMENT METHOD */}
              <div className="rounded-lg bg-white p-6 shadow-sm">

                <h2 className="mb-5 text-xl font-bold">
                  2. PAYMENT METHOD
                </h2>

                <label className="flex cursor-pointer items-center gap-3 rounded border p-4">
                  <input
                    type="radio"
                    name="payment"
                    value="COD"
                    checked={payment === "COD"}
                    onChange={(e) => setPayment(e.target.value)}
                  />

                  <div>
                    <p className="font-bold">
                      Cash On Delivery
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay when your order arrives.
                    </p>
                  </div>
                </label>

              </div>

            </div>

            {/* ORDER SUMMARY */}
            <div className="h-fit rounded-lg bg-white p-6 shadow-sm">

              <h2 className="mb-6 border-b pb-4 font-bold">
                3. ORDER SUMMARY
              </h2>

              {bag.map((product) => (
                <div
                  key={product.id}
                  className="mb-4 flex gap-3"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-16 rounded object-cover"
                  />

                  <div>
                    <p className="font-bold">
                      {product.brand}
                    </p>

                    <p className="text-sm text-gray-500">
                      {product.name}
                    </p>

                    <p className="text-sm">
                      Quantity: {product.quantity || 1}
                    </p>

                    <p className="font-bold">
                      ₹{product.price}
                    </p>
                  </div>
                </div>
              ))}

              <div className="space-y-4 border-t pt-4 text-sm">

                <p className="flex justify-between">
                  Total MRP
                  <span>₹{subtotal}</span>
                </p>

                <p className="flex justify-between">
                  Delivery Charges
                  <span>
                    {delivery === 0 ? "FREE" : `₹${delivery}`}
                  </span>
                </p>

                <p className="flex justify-between border-t pt-4 text-base font-bold">
                  Total Amount
                  <span>₹{total}</span>
                </p>

              </div>

              <button
                type="submit"
                disabled={bag.length === 0}
                className="mt-7 w-full bg-pink-600 py-3 font-bold text-white hover:bg-pink-700 disabled:opacity-50"
              >
                PLACE ORDER
              </button>

            </div>

          </form>
        </div>
      </div>
    );
  }

  // SHOPPING BAG PAGE
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-2xl font-bold text-gray-800">
          SHOPPING BAG ({bag.length} Items)
        </h1>

        {bag.length === 0 ? (
          <div className="rounded-lg bg-white py-20 text-center shadow-sm">

            <div className="mb-4 text-6xl">🛍️</div>

            <h2 className="mb-3 text-xl font-bold">
              Hey, it feels so light!
            </h2>

            <p className="mb-6 text-gray-500">
              There is nothing in your bag. Let's add some items.
            </p>

            <Link
              to="/"
              className="inline-block bg-pink-600 px-8 py-3 font-bold text-white"
            >
              CONTINUE SHOPPING
            </Link>

          </div>
        ) : (

          <div className="grid gap-6 md:grid-cols-3">

            <div className="space-y-4 md:col-span-2">

              {bag.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-4 rounded-lg border bg-white p-4 shadow-sm"
                >

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-40 w-28 rounded object-cover"
                  />

                  <div className="flex flex-1 flex-col justify-between">

                    <div>
                      <h3 className="font-bold text-gray-800">
                        {product.brand}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {product.name}
                      </p>

                      <p className="mt-3 font-bold">
                        ₹{product.price}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-3">

                      <span className="text-sm font-medium">
                        Quantity:
                      </span>

                      <button
                        onClick={() => decreaseQuantity(product.id)}
                        className="h-8 w-8 rounded border font-bold"
                      >
                        −
                      </button>

                      <span className="font-bold">
                        {product.quantity || 1}
                      </span>

                      <button
                        onClick={() => increaseQuantity(product.id)}
                        className="h-8 w-8 rounded border font-bold"
                      >
                        +
                      </button>

                    </div>

                    <button
                      onClick={() => removeFromBag(product.id)}
                      className="mt-4 w-fit text-sm font-bold text-pink-600"
                    >
                      REMOVE
                    </button>

                  </div>
                </div>
              ))}

              <Link
                to="/"
                className="inline-block text-sm font-bold text-pink-600"
              >
                ← CONTINUE SHOPPING
              </Link>

            </div>

            {/* PRICE DETAILS */}
            <div className="h-fit rounded-lg border bg-white p-6 shadow-sm">

              <h2 className="mb-6 border-b pb-4 text-sm font-bold">
                PRICE DETAILS
              </h2>

              <div className="space-y-4 text-sm">

                <p className="flex justify-between">
                  Total MRP
                  <span>₹{subtotal}</span>
                </p>

                <p className="flex justify-between">
                  Delivery Charges
                  <span className={delivery === 0 ? "text-green-600" : ""}>
                    {delivery === 0 ? "FREE" : `₹${delivery}`}
                  </span>
                </p>

                {delivery > 0 && (
                  <p className="text-xs text-gray-500">
                    Shop for ₹999 or more to get free delivery.
                  </p>
                )}

                <div className="border-t pt-4">
                  <p className="flex justify-between text-base font-bold">
                    Total Amount
                    <span>₹{total}</span>
                  </p>
                </div>

              </div>

              <button
                onClick={() => setShowCheckout(true)}
                className="mt-7 w-full bg-pink-600 py-3 text-sm font-bold text-white hover:bg-pink-700"
              >
                PLACE ORDER
              </button>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
