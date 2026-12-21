// src/pages/billing/SubscriptionBillingPage.jsx
import { useState } from "react";
import { Check } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";

const PLANS = [
  {
    id: "free",
    name: "Free",
    tagline: "Perfect for getting started",
    price: 0,
    sitesLimit: 3,
    promptsLimit: 50,
    features: [
      "Up to 3 sites",
      "Basic AI generation (50/mo)",
      "Community support",
      "Basic error detection",
      "7-day deployment history",
      "Standard health checks",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For agencies and professionals",
    price: 49,
    sitesLimit: 15,
    promptsLimit: 500,
    features: [
      "Up to 15 sites",
      "Full AI generation (500/mo)",
      "Priority email support",
      "Advanced self-healing",
      "90-day deployment history",
      "Real-time health monitoring",
      "IP whitelist security",
      "Rollback snapshots",
    ],
  },
  {
    id: "agency",
    name: "Agency",
    tagline: "For large-scale operations",
    price: 199,
    sitesLimit: null,
    promptsLimit: null,
    features: [
      "Unlimited sites",
      "Unlimited AI generation",
      "Dedicated support + SLA",
      "Full self-healing suite",
      "Unlimited history",
      "Custom health rules",
      "API access",
      "White-label reports",
    ],
  },
];

const PLAN_ORDER = { free: 0, pro: 1, agency: 2 };

export default function SubscriptionBillingPage() {
  const [currentPlanId, setCurrentPlanId] = useState("pro");
  const [isManageOpen, setIsManageOpen] = useState(false);

  const currentPlan = PLANS.find((p) => p.id === currentPlanId) || PLANS[1];
  const sitesUsed = 8;
  const promptsUsed = 124;

  const sitesPct = currentPlan.sitesLimit
    ? Math.min(100, (sitesUsed / currentPlan.sitesLimit) * 100)
    : 12;
  const promptsPct = currentPlan.promptsLimit
    ? Math.min(100, (promptsUsed / currentPlan.promptsLimit) * 100)
    : 10;

  return (
    <DashboardLayout title="Subscription & Billing">
      <div className="mx-auto w-full max-w-[1136px] space-y-6">
        {/* Current Plan Summary Card */}
        <section className="flex flex-col gap-5 rounded-[12px] border border-[#E5EAF2] bg-white p-6 shadow-[0_1px_8px_rgba(0,0,0,0.03)] lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="text-[11px] text-[#94A3B8]">Current Plan</p>
            <div className="mt-1 flex items-center gap-2.5">
              <h2 className="text-[22px] font-bold leading-none tracking-[-0.02em] text-[#1A2030]">
                {currentPlan.name} Plan
              </h2>
              <span className="inline-flex items-center rounded-[5px] bg-[#EDFCF2] px-2 py-0.5 text-[10px] font-semibold text-[#15803D]">
                Active
              </span>
            </div>
            <p className="mt-1.5 text-[13px] font-semibold text-[#1A2030]">
              ${currentPlan.price} / month
            </p>
            <p className="mt-1.5 text-[11px] text-[#94A3B8]">
              Renews on Jul 15, 2026 · Payment method: Visa ending 4242
            </p>
          </div>

          {/* Usage progress bars */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <div className="w-full sm:w-[160px]">
              <p className="text-[10px] text-[#94A3B8]">Sites Used</p>
              <p className="mt-0.5 text-[13px] font-bold text-[#1A2030]">
                {sitesUsed} of {currentPlan.sitesLimit ?? "Unlimited"}
              </p>
              <div className="mt-2 h-[6px] w-full overflow-hidden rounded-full bg-[#E5EAF2]">
                <div
                  className="h-full rounded-full bg-[#3B6EF5] transition-all"
                  style={{ width: `${sitesPct}%` }}
                />
              </div>
            </div>

            <div className="w-full sm:w-[160px]">
              <p className="text-[10px] text-[#94A3B8]">AI Prompts (Monthly)</p>
              <p className="mt-0.5 text-[13px] font-bold text-[#1A2030]">
                {promptsUsed} of {currentPlan.promptsLimit ?? "Unlimited"}
              </p>
              <div className="mt-2 h-[6px] w-full overflow-hidden rounded-full bg-[#E5EAF2]">
                <div
                  className="h-full rounded-full bg-[#3B6EF5] transition-all"
                  style={{ width: `${promptsPct}%` }}
                />
              </div>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => setIsManageOpen(true)}
            className="h-[36px] shrink-0 px-4 text-[12px]"
          >
            Manage Plan
          </Button>
        </section>

        {/* Available Plans Section (Figma Group 785: 1136px × 400px, gap 20px) */}
        <section>
          <h3 className="mb-3.5 text-[14px] font-bold tracking-[-0.01em] text-[#1A2030]">
            Available Plans
          </h3>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {PLANS.map((plan) => {
              const isCurrent = plan.id === currentPlanId;
              const isUpgrade = PLAN_ORDER[plan.id] > PLAN_ORDER[currentPlanId];

              return (
                <article
                  key={plan.id}
                  className={[
                    "relative flex min-h-[400px] flex-col rounded-[12px] bg-white p-6 shadow-[0_1px_8px_rgba(0,0,0,0.03)] transition-colors",
                    isCurrent
                      ? "border-[1.5px] border-[#3B6EF5]"
                      : "border border-[#E5EAF2]",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-[17px] font-bold tracking-[-0.01em] text-[#1A2030]">
                        {plan.name}
                      </h4>
                      <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                        {plan.tagline}
                      </p>
                    </div>

                    {isCurrent && (
                      <span className="inline-flex shrink-0 items-center rounded-[5px] bg-[#3B6EF5] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                        Current
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1 border-b border-[#F1F5F9] pb-4">
                    <span className="text-[28px] font-bold leading-none tracking-[-0.02em] text-[#1A2030]">
                      ${plan.price}
                    </span>
                    <span className="text-[11px] text-[#94A3B8]">/month</span>
                  </div>

                  <ul className="mt-4 flex-1 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-[11.5px] text-[#64748B]"
                      >
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-[#16A34A]"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    {isCurrent ? (
                      <button
                        type="button"
                        disabled
                        className="inline-flex h-[38px] w-full cursor-default items-center justify-center rounded-[8px] border border-[#E5EAF2] bg-[#F1F5F9] text-[12px] font-semibold text-[#94A3B8]"
                      >
                        Current Plan
                      </button>
                    ) : isUpgrade ? (
                      <Button
                        type="button"
                        fullWidth
                        onClick={() => setCurrentPlanId(plan.id)}
                        className="h-[38px] text-[12px]"
                      >
                        Upgrade
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        variant="outline"
                        fullWidth
                        onClick={() => setCurrentPlanId(plan.id)}
                        className="h-[38px] text-[12px]"
                      >
                        Downgrade
                      </Button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      {/* Manage Plan Modal */}
      <Modal
        isOpen={isManageOpen}
        onClose={() => setIsManageOpen(false)}
        title="Manage Subscription"
        subtitle={`Currently subscribed to ${currentPlan.name} Plan ($${currentPlan.price}/mo)`}
        maxWidth="max-w-[460px]"
      >
        <div className="space-y-4">
          <div className="rounded-[8px] border border-[#E5EAF2] bg-[#F8F9FC] p-4 text-[12px] text-[#64748B]">
            <p className="font-semibold text-[#1A2030]">Payment Method</p>
            <p className="mt-1">Visa ending in 4242 · Expires 09/2028</p>
            <p className="mt-2">Next billing date: Jul 15, 2026</p>
          </div>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsManageOpen(false)}
            >
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
