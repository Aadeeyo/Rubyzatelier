import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/utils";
import { BANK_TRANSFER, BUSINESS_PHONE_DISPLAY, WHATSAPP_URL } from "@/lib/site";
import { CopyableField } from "@/components/copyable-field";

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: { include: { variant: { include: { product: true } } } },
      address: true,
      customer: true,
    },
  });

  if (!order) notFound();

  const firstName = (order.address?.fullName ?? order.customer?.name)?.split(" ")[0];

  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-16 sm:px-8">
      <p className="font-sans text-sm uppercase tracking-[0.3em] text-terracotta">
        Order placed
      </p>
      <h1 className="mt-2 font-display text-4xl text-espresso">
        Thank you{firstName ? `, ${firstName}` : ""}!
      </h1>
      <p className="mt-3 font-sans text-lg text-espresso/60">
        Order #{order.id.slice(-8).toUpperCase()} is awaiting payment confirmation.
      </p>

      <div className="mt-8 rounded-xl border border-terracotta/30 bg-terracotta/5 p-6">
        <h2 className="font-display text-xl text-espresso">Pay via bank transfer</h2>
        {BANK_TRANSFER.isConfigured ? (
          <>
            <dl className="mt-4 grid grid-cols-1 gap-y-3 font-sans text-base sm:grid-cols-2 sm:gap-y-2">
              <dt className="text-espresso/50">Bank</dt>
              <dd className="text-espresso">{BANK_TRANSFER.bankName}</dd>
              <dt className="text-espresso/50">Account name</dt>
              <dd className="text-espresso">{BANK_TRANSFER.accountName}</dd>
              <dt className="text-espresso/50">Account number</dt>
              <dd className="text-espresso">
                <CopyableField value={BANK_TRANSFER.accountNumber} className="tracking-widest" />
              </dd>
              <dt className="text-espresso/50">Amount</dt>
              <dd className="text-espresso">{formatNaira(order.total)}</dd>
              <dt className="text-espresso/50">Reference</dt>
              <dd className="text-espresso">
                {order.paymentRef ? <CopyableField value={order.paymentRef} /> : "—"}
              </dd>
            </dl>
            <p className="mt-4 font-sans text-sm text-espresso/50">
              Transfer the exact amount to the account above, using{" "}
              <strong className="text-espresso">{order.paymentRef}</strong> as your
              transfer narration/reference. Your order will be marked paid once
              we confirm the transfer, and you&apos;ll get an email once that
              happens.
            </p>
          </>
        ) : (
          <p className="mt-4 font-sans text-base text-espresso/70">
            Please{" "}
            <a href={WHATSAPP_URL} className="text-terracotta underline">
              message us on WhatsApp ({BUSINESS_PHONE_DISPLAY})
            </a>{" "}
            for our account details. Quote reference {order.paymentRef ?? order.id} and the amount,{" "}
            {formatNaira(order.total)}.
          </p>
        )}
      </div>

      <div className="mt-6 rounded-xl border border-cocoa/15 bg-cream p-6">
        <h2 className="font-display text-xl text-espresso">
          {order.deliveryMethod === "PICKUP" ? "Pickup" : "Delivery"}
        </h2>
        <p className="mt-2 font-sans text-sm text-espresso/60">
          {order.deliveryMethod === "PICKUP"
            ? "Your order will be ready for pickup near Maradox Supermarket, Oriokuta, Ogijo, immediately after we confirm your payment. We'll email you when it's ready."
            : "We'll arrange delivery once your payment is confirmed and email you the delivery cost and courier details. The delivery fee is paid directly to the delivery partner on arrival — it's not part of the amount above."}
        </p>
      </div>

      <div className="mt-8">
        <h2 className="font-display text-xl text-espresso">Items</h2>
        <div className="mt-3 flex flex-col divide-y divide-cocoa/15">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between py-3 font-sans text-base">
              <span className="text-espresso">
                {item.variant.product.name} × {item.quantity}
              </span>
              <span className="text-espresso">
                {formatNaira(item.unitPrice * item.quantity)}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between border-t border-cocoa/15 pt-4 font-display text-xl text-espresso">
          <span>Total</span>
          <span>{formatNaira(order.total)}</span>
        </div>
      </div>
    </div>
  );
}
