const API_BASE_URL = 'http://localhost:5000/api';

export function getAdminToken(): string | null {
  return sessionStorage.getItem('credvault_jwt_token');
}

export function setAdminToken(token: string): void {
  sessionStorage.setItem('credvault_jwt_token', token);
}

export function clearAdminToken(): void {
  sessionStorage.removeItem('credvault_jwt_token');
  sessionStorage.removeItem('credvault_admin');
}

export async function requestCertificateApi(data: {
  name: string;
  phone: string;
  gender: string;
  city: string;
  state: string;
}) {
  const res = await fetch(`${API_BASE_URL}/applications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function trackApplicationApi(applicationId: string) {
  const res = await fetch(`${API_BASE_URL}/applications/track/${encodeURIComponent(applicationId.trim())}`);
  return res.json();
}

export async function verifyCertificateApi(certificateId: string) {
  const res = await fetch(`${API_BASE_URL}/certificates/verify/${encodeURIComponent(certificateId.trim())}`);
  return res.json();
}

export async function adminLoginApi(credentials: { username: string; password: string }) {
  const res = await fetch(`${API_BASE_URL}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  });
  return res.json();
}

export async function fetchAdminApplicationsApi() {
  const token = getAdminToken();
  const res = await fetch(`${API_BASE_URL}/admin/applications`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.json();
}

export async function approveApplicationApi(applicationId: string) {
  const token = getAdminToken();
  const res = await fetch(`${API_BASE_URL}/admin/applications/${encodeURIComponent(applicationId)}/approve`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.json();
}

export async function rejectApplicationApi(applicationId: string, reason?: string) {
  const token = getAdminToken();
  const res = await fetch(`${API_BASE_URL}/admin/applications/${encodeURIComponent(applicationId)}/reject`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ reason: reason || 'Application rejected by administration.' })
  });
  return res.json();
}

export async function fetchAdminCertificatesApi() {
  const token = getAdminToken();
  const res = await fetch(`${API_BASE_URL}/admin/certificates`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.json();
}

export async function revokeCertificateApi(certificateId: string) {
  const token = getAdminToken();
  const res = await fetch(`${API_BASE_URL}/admin/certificates/${encodeURIComponent(certificateId)}/revoke`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.json();
}
