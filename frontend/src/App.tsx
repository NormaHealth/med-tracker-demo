import { useEffect, useState, useCallback } from 'react';
import type { User, Medication, Prescription } from './types';
import { fetchUsers, fetchUserPrescriptions, fetchMedications } from './api';
import { UserSelect } from './components/UserSelect';
import { PrescriptionList } from './components/PrescriptionList';
import { TreatmentPlansSection } from './components/TreatmentPlansSection';
import { CreateTreatmentPlanForm } from './components/CreateTreatmentPlanForm';

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingPrescriptions, setLoadingPrescriptions] = useState(false);
  const [treatmentPlanRefresh, setTreatmentPlanRefresh] = useState(0);

  // Load users and medications on mount
  useEffect(() => {
    async function loadInitialData() {
      try {
        const [usersData, medsData] = await Promise.all([
          fetchUsers(),
          fetchMedications(),
        ]);
        setUsers(usersData);
        setMedications(medsData);
      } catch (err) {
        console.error('Failed to load initial data:', err);
      } finally {
        setLoadingUsers(false);
      }
    }

    loadInitialData();
  }, []);

  // Load prescriptions when user is selected
  useEffect(() => {
    if (!selectedUserId) {
      setPrescriptions([]);
      return;
    }

    async function loadPrescriptions() {
      setLoadingPrescriptions(true);
      try {
        const data = await fetchUserPrescriptions(selectedUserId!);
        setPrescriptions(data.prescriptions || []);
      } catch (err) {
        console.error('Failed to load prescriptions:', err);
        setPrescriptions([]);
      } finally {
        setLoadingPrescriptions(false);
      }
    }

    loadPrescriptions();
  }, [selectedUserId]);

  const handleTreatmentPlanCreated = useCallback(() => {
    setTreatmentPlanRefresh((prev) => prev + 1);
  }, []);

  const selectedUser = users.find((u) => u.id === selectedUserId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-teal-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 
                              flex items-center justify-center shadow-sm">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                        d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Medication Tracker</h1>
                <p className="text-sm text-slate-500">Patient medication management</p>
              </div>
            </div>
            <UserSelect
              users={users}
              selectedUserId={selectedUserId}
              onSelect={setSelectedUserId}
              loading={loadingUsers}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {!selectedUserId ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl 
                            bg-slate-100 text-slate-400 mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">Select a Patient</h2>
            <p className="text-slate-500 max-w-md mx-auto">
              Choose a patient from the dropdown above to view their prescriptions and treatment plans.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Patient Info */}
            <div className="bg-white rounded-xl p-6 border border-slate-200">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 
                                flex items-center justify-center text-white text-xl font-bold shadow-sm">
                  {selectedUser?.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{selectedUser?.name}</h2>
                  <p className="text-slate-500">{selectedUser?.email}</p>
                </div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Prescriptions */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-slate-900">Current Prescriptions</h2>
                  {loadingPrescriptions && (
                    <span className="text-sm text-slate-500 animate-pulse">Loading prices...</span>
                  )}
                </div>
                <PrescriptionList 
                  prescriptions={prescriptions} 
                  loading={loadingPrescriptions} 
                />
              </section>

              {/* Treatment Plans */}
              <section className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">Treatment Plans</h2>
                  <TreatmentPlansSection 
                    userId={selectedUserId} 
                    refreshTrigger={treatmentPlanRefresh}
                  />
                </div>

                <CreateTreatmentPlanForm
                  userId={selectedUserId}
                  medications={medications}
                  onCreated={handleTreatmentPlanCreated}
                />
              </section>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 mt-12">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <p className="text-sm text-slate-400 text-center">
            Interview Challenge — Medication Tracker Demo
          </p>
        </div>
      </footer>
    </div>
  );
}
