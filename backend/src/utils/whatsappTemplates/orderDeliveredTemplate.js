
const orderDeliveredTemplate = (order) => {
  const shippingAddress = order?.shippingAddress;
  const items = order?.orderItems || [];

  const customerName = shippingAddress?.name || "Customer";
  const orderId = order?._id || "N/A";

  const itemsList = items
    .map((item) => {
      const productName = item?.productName || "Product";
      const variantName = item?.productVariantName
        ? ` - ${item.productVariantName}`
        : "";
      const quantity = item?.quantity || 1;

      return `• ${productName}${variantName} × ${quantity}`;
    })
    .join("\n");

  return {
    name: customerName,
    orderId,
    items: itemsList || "Order items",
    message: `Hi ${customerName}, your SWAAD order has been delivered successfully! 🎉

📦 Order #${orderId}

Order Details:
${itemsList || "Order items"}

We hope you enjoy your order and love the taste of Punjab! 💛

Thank you for choosing SWAAD – Taste of Punjab!`,
  };
};

module.exports = orderDeliveredTemplate;
