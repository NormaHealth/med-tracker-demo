import { useEffect, useState } from 'react';
import type { TreatmentPlan } from '../types';
import { fetchTreatmentPlans } from '../api';
import { TreatmentPlanCard } from './TreatmentPlanCard';

interface TreatmentPlansSectionProps {
  userId: string;
  refreshTrigger?: number;
}

export function TreatmentPlansSection({ userId, refreshTrigger }: TreatmentPlansSectionProps) {
  const [plans, setPlans] = useState<TreatmentPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPlans() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchTreatmentPlans(userId);
        setPlans(data);
      } catch (err) {
        setError('Unable to load treatment plans');
        setPlans([]);
      } finally {
        setLoading(false);
      }
    }

    loadPlans();
  }, [userId, refreshTrigger]);

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2].map((i) => (
          <div key={i} className="animate-pulse bg-white rounded-xl p-5 border border-slate-200">
            <div className="space-y-3">
              <div className="h-5 bg-slate-200 rounded w-40"></div>
              <div className="h-4 bg-slate-100 rounded w-32"></div>
              <div className="space-y-2 mt-4">
                <div className="h-10 bg-slate-50 rounded-lg"></div>
                <div className="h-10 bg-slate-50 rounded-lg"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full 
                        bg-red-100 text-red-600 mb-3">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <p className="text-red-800 font-medium">{error}</p>
        <p className="text-red-600 text-sm mt-1">
          The treatment plans endpoint may not be implemented yet.
        </p>
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
        <div className="text-slate-400 text-lg">No treatment plans</div>
        <p className="text-slate-400 text-sm mt-1">
          Create a treatment plan using the form below.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {plans.map((plan) => (
        <TreatmentPlanCard key={plan.id} plan={plan} />
      ))}
    </div>
  );
}
