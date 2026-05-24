// app/thank-you/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";

interface Order {
  _id: string;
  clientName: string;
  city: string;
  tel: string;
  status: string;
  total: number;
  deliveryPrice: number;
  products: {
    product: {
      name: string;
    };
    quantity: number;
    price: number;
  }[];
}

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: { orderId?: string };
}) {
  const orderId = searchParams.orderId;

  if (!orderId) return notFound();

  let order: Order | null = null;

  try {
    const res = await fetch(`http://localhost:5000/api/orders/${orderId}`, {
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch order");

    order = await res.json();
  } catch (error) {
    console.error("Error fetching order:", error);
    return notFound();
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-green-600 mb-4">
          ✅ Merci pour votre commande, {order.clientName} !
        </h2>
        <p className="text-lg text-blue-800 max-w-xl mx-auto">
          Votre commande sera expédiée à <strong>{order.city}</strong> dans les 72 heures. Nous vous
          contacterons au <strong>{order.tel}</strong> pour confirmer la commande. 😊🔒
        </p>
      </div>

      <Link href="/" className="bg-red-600 text-white px-6 py-3 rounded-md text-lg">
        Continuer vos achats
      </Link>

      <div className="mt-10 w-full max-w-3xl bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-2 gap-4 text-left text-sm border-b pb-4 mb-4">
          <div>
            <strong>Informations de paiement</strong>
            <p className="text-gray-600">Paiement à la livraison</p>
          </div>
          <div>
            <strong>Statut</strong>
            <p className={order.status === "paid" ? "text-green-500" : "text-yellow-600"}>
              {order.status === "paid" ? "Payé" : "Non payé"}
            </p>
          </div>
        </div>

        <div className="text-left text-sm mb-4 space-y-2">
          {order.products.map((item, i) => (
            <div key={i} className="flex justify-between">
              <span>
                {item.quantity}x {item.product.name}
              </span>
              <span>{item.price * item.quantity} د.ت</span>
            </div>
          ))}
        </div>

        <div className="text-right text-gray-700 space-y-1 border-t pt-4">
          <div>Livraison: {order.deliveryPrice} د.ت</div>
          <div className="font-bold text-red-700">Total: {order.total} د.ت</div>
        </div>
      </div>
    </main>
  );
}
