
import { PortfolioResponse, RegistrationSubmitInput, RegistrationSubmitOutput } from "@/types";

// Using the provided Apps Script URL
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzWv6TE9PaSPu_Q0mk3CeFc8IdJu1-gLNwyyHx_KAgAh5i_QljrluiduWC026_LvxGvIA/exec";

export async function fetchPortfolioData(): Promise<PortfolioResponse> {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'GET',
    cache: 'no-store'
  });
  if (!res.ok) throw new Error("Failed to fetch portfolio data");
  return res.json();
}

export async function submitRegistration(data: RegistrationSubmitInput): Promise<RegistrationSubmitOutput> {
  const params = new URLSearchParams();
  
  // Mapping frontend keys to backend parameters
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, value.toString());
    }
  });

  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    mode: 'cors',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params.toString()
  });

  if (!res.ok) throw new Error("Submission failed");
  return res.json();
}

// Status update is now primarily handled by Midtrans Webhooks/Notifications directly to Apps Script,
// but we keep a simplified local updater if needed for immediate UI response.
export async function updatePaymentStatus(orderId: string, status: string, notificationResponse?: any): Promise<any> {
  const params = new URLSearchParams();
  // Note: The backend handleMidtransNotification expects a JSON notification.
  // We trigger it via POST if we want manual client-side override, but standard flow
  // uses the backend's direct notification endpoint.
  params.append('order_id', orderId);
  params.append('transaction_status', status === 'success' ? 'settlement' : status);
  
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    mode: 'cors',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(notificationResponse || { order_id: orderId, transaction_status: status })
  });

  if (!res.ok) throw new Error("Failed to update status");
  return res.json();
}
