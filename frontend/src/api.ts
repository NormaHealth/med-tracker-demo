import type { User, UserWithPrescriptions, Medication, TreatmentPlan, CreateTreatmentPlanRequest } from './types';

const API_BASE = 'http://localhost:3000';

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(`${API_BASE}/users`);
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  return response.json();
}

export async function fetchUserPrescriptions(userId: string): Promise<UserWithPrescriptions> {
  const response = await fetch(`${API_BASE}/users/${userId}/prescriptions`);
  if (!response.ok) {
    throw new Error('Failed to fetch prescriptions');
  }
  return response.json();
}

export async function fetchMedications(): Promise<Medication[]> {
  const response = await fetch(`${API_BASE}/medications`);
  if (!response.ok) {
    throw new Error('Failed to fetch medications');
  }
  return response.json();
}

export async function fetchMedicationPrice(medicationId: string): Promise<{ price: number }> {
  const response = await fetch(`${API_BASE}/medications/${medicationId}/price`);
  if (!response.ok) {
    throw new Error('Failed to fetch medication price');
  }
  return response.json();
}

// Treatment Plan API (endpoints don't exist yet - for candidate to implement)
export async function fetchTreatmentPlans(userId: string): Promise<TreatmentPlan[]> {
  const response = await fetch(`${API_BASE}/users/${userId}/treatment-plans`);
  if (!response.ok) {
    throw new Error('Failed to fetch treatment plans');
  }
  return response.json();
}

export async function createTreatmentPlan(
  userId: string,
  data: CreateTreatmentPlanRequest
): Promise<TreatmentPlan> {
  const response = await fetch(`${API_BASE}/users/${userId}/treatment-plans`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to create treatment plan');
  }
  return response.json();
}
