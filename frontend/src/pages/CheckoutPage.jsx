import { useSearchParams } from "react-router-dom";
import { SUBSCRIPTION_PLANS } from "../config/pricing";
const CheckoutPage = () => {
  const [searchParams] = useSearchParams();
const planName = searchParams.get("plan");
const billing = searchParams.get("billing") || "monthly";
const variantId = searchParams.get("variantId");

const selectedPlan = SUBSCRIPTION_PLANS.find(
  (item) => item.name === planName
);

const price =
  billing === "yearly"
    ? selectedPlan?.yearlyPrice
    : selectedPlan?.monthlyPrice;
  return (
  <div style={{ padding: "40px", color: "#fff" }}>
    <h1>Earnetix Membership Checkout</h1>

    <div
      style={{
        marginTop: "30px",
        padding: "30px",
        maxWidth: "500px",
        background: "#111827",
        border: "1px solid #263244",
        borderRadius: "18px",
      }}
    >
      <h2>{planName}</h2>

      <h1>
        ${price}
        <span style={{ fontSize: "16px", color: "#9ca3af" }}>
          {" "}/ {billing === "yearly" ? "year" : "month"}
        </span>
      </h1>

      <p style={{ color: "#9ca3af" }}>
        {billing === "yearly" ? "Yearly" : "Monthly"} Earnetix membership subscription
      </p>

      <button
  onClick={() => {
    const checkoutUrl = variantId
      ? `https://earnetix.lemonsqueezy.com/checkout/buy/${variantId}`
      : "https://earnetix.lemonsqueezy.com/checkout/buy/fd04ef48-04ff-4a85-b97d-7b24765bf7a4";
    window.location.href = checkoutUrl;
  }}
  style={{
          width: "100%",
          marginTop: "20px",
          padding: "15px",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "700",
        }}
      >
        Continue to Payment
      </button>
    </div>
  </div>
);
};

export default CheckoutPage;