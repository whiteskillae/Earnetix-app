import {
  QUICK_EARN_PRICING,
  SKILL_PRICING,
  SUBSCRIPTION_PLANS,
} from "../config/pricing";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const formatUSD = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

export default function PricingPage() {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState("monthly");
  const handlePlanSelect = (plan) => {
  const variantId =
    billingCycle === "monthly"
      ? plan.lemonSqueezyMonthlyVariantId
      : plan.lemonSqueezyYearlyVariantId;

  navigate(
    `/checkout?plan=${encodeURIComponent(plan.name)}&billing=${billingCycle}&variantId=${variantId}`
  );
};
  const priceText = (item) => {
    if (item.minPrice === item.maxPrice) {
      return formatUSD(item.minPrice);
    }

    return `${formatUSD(item.minPrice)} - ${formatUSD(item.maxPrice)}`;
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <span style={styles.label}>EARNETIX PRICING</span>
          <h1 style={styles.title}>Earn with your skills.</h1>
          <p style={styles.subtitle}>
            Complete quick tasks or use your professional expertise to earn.
          </p>
        </div>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Quick Earn</h2>
          <p style={styles.sectionText}>
            Simple tasks with fixed or predefined earning ranges.
          </p>

          <div style={styles.grid}>
            {QUICK_EARN_PRICING.map((item) => (
              <div key={item.id} style={styles.card}>
                <h3 style={styles.cardTitle}>{item.name}</h3>

                {item.description && (
                  <p style={styles.description}>{item.description}</p>
                )}

                <div style={styles.price}>{priceText(item)}</div>
                <span style={styles.perTask}>per approved task</span>
              </div>
            ))}
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Membership Plans</h2>

          <div style={styles.planGrid}>
            <div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "30px",
  }}
>
  <button
    onClick={() => setBillingCycle("monthly")}
    style={{
      padding: "10px 22px",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "600",
      border: "1px solid #3b82f6",
      background: billingCycle === "monthly" ? "#3b82f6" : "transparent",
      color: "#fff",
    }}
  >
    Monthly
  </button>

  <button
    onClick={() => setBillingCycle("yearly")}
    style={{
      padding: "10px 22px",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "600",
      border: "1px solid #3b82f6",
      background: billingCycle === "yearly" ? "#3b82f6" : "transparent",
      color: "#fff",
      
    }}
  >
    Yearly - Save
  </button>
</div>
{SUBSCRIPTION_PLANS.map((plan) => (
              <div key={plan.id} style={styles.planCard}>
                <h3 style={styles.planName}>{plan.name}</h3>

                <div style={styles.planPrice}>
                  ${billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice}
                  <span style={styles.month}>
  {billingCycle === "monthly" ? " / month" : " / year"}
</span>
                </div>

                {plan.verifiedBadge && (
                  <div style={styles.badge}>✓ Verified Member Badge</div>
                )}

                <button
  style={styles.button}
  onClick={() => handlePlanSelect(plan)}
>
  {`Choose ${plan.name}`}
</button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#090b12",
    color: "#ffffff",
    padding: "60px 20px",
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },

  header: {
    marginBottom: "60px",
  },

  label: {
    fontSize: "13px",
    letterSpacing: "2px",
    opacity: 0.6,
  },

  title: {
    fontSize: "48px",
    margin: "12px 0",
  },

  subtitle: {
    fontSize: "18px",
    color: "#9ea4b3",
  },

  section: {
    marginBottom: "70px",
  },

  sectionTitle: {
    fontSize: "30px",
    marginBottom: "5px",
  },

  sectionText: {
    color: "#9097a7",
    marginBottom: "25px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "18px",
  },

  card: {
    background: "#121621",
    border: "1px solid #232938",
    borderRadius: "16px",
    padding: "24px",
  },

  cardTitle: {
    marginTop: 0,
    fontSize: "18px",
  },

  description: {
    color: "#8e95a5",
    minHeight: "40px",
  },

  price: {
    marginTop: "25px",
    fontSize: "25px",
    fontWeight: "700",
  },

  perTask: {
    color: "#72798a",
    fontSize: "13px",
  },

  planGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px",
  },

  planCard: {
    background: "#121621",
    border: "1px solid #2a3142",
    borderRadius: "18px",
    padding: "30px",
  },

  planName: {
    fontSize: "22px",
  },

  planPrice: {
    fontSize: "38px",
    fontWeight: "700",
    margin: "20px 0",
  },

  month: {
    fontSize: "14px",
    color: "#7f8798",
  },

  badge: {
    marginBottom: "25px",
    fontSize: "14px",
    fontWeight: "600",
  },

  button: {
    width: "100%",
    padding: "13px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
  },
};