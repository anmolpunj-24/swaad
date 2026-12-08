const orderShippedTemplate = (order) => {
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

  const shippingProvider = order?.shippingProvider || "Delivery partner";
  const trackingId = order?.shipmentTrackingId;
  const trackingUrl = order?.shipmentTrackingUrl;

  return {
    name: customerName,
    orderId,
    items: itemsList || "Order items",
    shippingProvider,
    trackingId: trackingId || "Not available",
    trackingUrl: trackingUrl || "Not available",
    message: `Hi ${customerName}, great news! 💛

🚚 Your SWAAD order has been shipped!

📦 Order #${orderId}

Order Details:
${itemsList || "Order items"}

Delivery Partner: ${shippingProvider}
Tracking ID: ${trackingId || "Not available"}
${trackingUrl ? `Track your order: ${trackingUrl}` : "Tracking link will be available soon."}

Thank you for choosing SWAAD – Taste of Punjab!`,
  };
};

module.exports = orderShippedTemplate;
