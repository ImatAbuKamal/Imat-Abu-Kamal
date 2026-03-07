
import { PortfolioResponse, RegistrationSubmitInput, RegistrationSubmitOutput } from "@/types";

const APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL || "https://script.google.com/macros/s/AKfycbzWv6TE9PaSPu_Q0mk3CeFc8IdJu1-gLNwyyHx_KAgAh5i_QljrluiduWC026_LvxGvIA/exec";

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
  params.append('action', 'register');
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

export async function updatePaymentStatus(orderId: string, status: string, notificationResponse?: any): Promise<any> {
  const params = new URLSearchParams();
  params.append('action', 'updateStatus');
  params.append('order_id', orderId);
  params.append('status', status);
  if (notificationResponse) {
    params.append('notification_response', JSON.stringify(notificationResponse));
  }

  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    mode: 'cors',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params.toString()
  });

  if (!res.ok) throw new Error("Failed to update status");
  return res.json();
}
