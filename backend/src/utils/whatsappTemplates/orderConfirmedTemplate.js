const currencyHandler = require("../helperFuntions/currencyHandler");

const orderConfirmedTemplate = (order) => {
  const shippingAddress = order?.shippingAddress;
  const items = order?.orderItems || [];

  const customerName = shippingAddress?.name;

  const orderId = order?._id || "N/A";

  const itemsList = items
    .map((item) => {
      const productName = item?.productName || "Product";
      const variantName = item?.productVariantName
        ? ` - ${item?.productVariantName}`
        : "";
      const quantity = item?.quantity || 1;

      return `• ${productName} ${variantName} × ${quantity}`;
    })
    .join("\n");

  const subtotal = Number(order?.subtotal || 0);
  const discount = Number(order?.discount || 0);
  const shippingAmount = Number(order?.shippingAmount || 0);
  const totalAmount = Number(order?.totalAmount || 0);
  const currency = order?.currency || "INR";

  return {
    name: customerName,
    orderId,
    items: itemsList || "Order items",
    subtotal: currencyHandler(subtotal),
    discount: currencyHandler(discount),
    shippingAmount: currencyHandler(shippingAmount),
    totalAmount: currencyHandler(totalAmount),
    currency,
    message: `Hi ${customerName}, thank you for shopping with SWAAD!

✅ Order Confirmed!

📦 Order #${orderId}

Order Details:
${itemsList || "Order items"}

Items Subtotal: ${currency} ${currencyHandler(subtotal)}
Discount: ${currency} ${currencyHandler(discount)}
Shipping Charges: ${currency} ${currencyHandler(shippingAmount)}

Total Amount: ${currency} ${currencyHandler(totalAmount)}

Your order will be shipped soon. We'll share the tracking details once your order is dispatched.

Thank you for choosing SWAAD – Taste of Punjab!`,
  };
};

module.exports = orderConfirmedTemplate;
