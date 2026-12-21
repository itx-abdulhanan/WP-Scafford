import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "../pages/auth/LoginPage";
import MfaLoginPage from "../pages/auth/MfaLoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";
import MfaSetupPage from "../pages/auth/MfaSetupPage";
import MainDashboardPage from "../pages/dashboard/MainDashboardPage";
import SitesListPage from "../pages/sites/SitesListPage";
import SiteDetailPage from "../pages/sites/siteDetail/SiteDetailPage";
import SubscriptionBillingPage from "../pages/billing/SubscriptionBillingPage";
import ProfileSettingsPage from "../pages/settings/ProfileSettingsPage";
import AuditLogsPage from "../pages/audit/AuditLogsPage";
import DeploymentsListPage from "../pages/deployments/DeploymentsListPage";
import DeploymentDetailPage from "../pages/deployments/DeploymentDetailPage";
import ErrorAlertsCenterPage from "../pages/alerts/ErrorAlertsCenterPage";
import SelfHealingActivityPage from "../pages/selfHealing/SelfHealingActivityPage";
import AiPromptInterfacePage from "../pages/ai/AiPromptInterfacePage";
import PromptHistoryPage from "../pages/ai/PromptHistoryPage";
import GeneratedCodeReviewPage from "../pages/ai/GeneratedCodeReviewPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/mfa" element={<MfaLoginPage />} />
      <Route path="/mfa-login" element={<Navigate to="/mfa" replace />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/mfa-setup" element={<MfaSetupPage />} />
      <Route path="/dashboard" element={<MainDashboardPage />} />
      <Route path="/sites" element={<SitesListPage />} />
      <Route path="/sites/:siteId" element={<SiteDetailPage />} />
      <Route path="/ai-prompts" element={<PromptHistoryPage />} />
      <Route path="/ai-prompts/interface" element={<AiPromptInterfacePage />} />
      <Route path="/ai-prompts/history" element={<PromptHistoryPage />} />
      <Route path="/ai-prompts/review" element={<GeneratedCodeReviewPage />} />
      <Route path="/deployments" element={<DeploymentsListPage />} />
      <Route path="/deployments/:deploymentId" element={<DeploymentDetailPage />} />
      <Route path="/alerts" element={<ErrorAlertsCenterPage />} />
      <Route path="/self-healing" element={<SelfHealingActivityPage />} />
      <Route path="/billing" element={<SubscriptionBillingPage />} />
      <Route path="/settings" element={<ProfileSettingsPage />} />
      <Route path="/audit-logs" element={<AuditLogsPage />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default AppRoutes;
