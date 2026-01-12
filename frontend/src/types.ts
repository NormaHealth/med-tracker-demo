export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  price?: number;
}

export interface Prescription {
  id: string;
  userId: string;
  medicationId: string;
  startDate: string;
  endDate: string | null;
  medication: Medication;
}

export interface UserWithPrescriptions extends User {
  prescriptions: Prescription[];
}

export interface TreatmentPlan {
  id: string;
  conditionName: string;
  medications: Medication[];
  createdAt: string;
}

export interface CreateTreatmentPlanRequest {
  conditionName: string;
  medicationIds: string[];
}
