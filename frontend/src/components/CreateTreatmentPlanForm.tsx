import { useState } from 'react';
import type { Medication } from '../types';
import { createTreatmentPlan } from '../api';

interface CreateTreatmentPlanFormProps {
  userId: string;
  medications: Medication[];
  onCreated: () => void;
}

export function CreateTreatmentPlanForm({ userId, medications, onCreated }: CreateTreatmentPlanFormProps) {
  const [conditionName, setConditionName] = useState('');
  const [selectedMedIds, setSelectedMedIds] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleToggleMedication = (medId: string) => {
    setSelectedMedIds((prev) =>
      prev.includes(medId)
        ? prev.filter((id) => id !== medId)
        : [...prev, medId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!conditionName.trim()) {
      setError('Please enter a condition name');
      return;
    }
    
    if (selectedMedIds.length === 0) {
      setError('Please select at least one medication');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await createTreatmentPlan(userId, {
        conditionName: conditionName.trim(),
        medicationIds: selectedMedIds,
      });
      setConditionName('');
      setSelectedMedIds([]);
      onCreated();
    } catch (err) {
      setError('Failed to create treatment plan');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 border border-slate-200">
      <h3 className="font-semibold text-slate-900 text-lg mb-4">Create Treatment Plan</h3>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="conditionName" className="block text-sm font-medium text-slate-700 mb-1">
            Condition Name
          </label>
          <input
            id="conditionName"
            type="text"
            value={conditionName}
            onChange={(e) => setConditionName(e.target.value)}
            placeholder="e.g., Type 2 Diabetes, Hypertension"
            className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg
                       focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500
                       placeholder:text-slate-400 transition-colors duration-150"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Select Medications
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {medications.map((med) => (
              <label
                key={med.id}
                className={`flex items-center p-3 rounded-lg border cursor-pointer
                           transition-all duration-150
                           ${selectedMedIds.includes(med.id)
                             ? 'border-teal-500 bg-teal-50 ring-1 ring-teal-500'
                             : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                           }`}
              >
                <input
                  type="checkbox"
                  checked={selectedMedIds.includes(med.id)}
                  onChange={() => handleToggleMedication(med.id)}
                  className="sr-only"
                />
                <span className={`w-4 h-4 rounded border mr-3 flex items-center justify-center
                                 ${selectedMedIds.includes(med.id)
                                   ? 'bg-teal-500 border-teal-500'
                                   : 'border-slate-300'
                                 }`}>
                  {selectedMedIds.includes(med.id) && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </span>
                <div>
                  <div className="font-medium text-slate-900 text-sm">{med.name}</div>
                  <div className="text-xs text-slate-500">{med.dosage}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-red-800 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full px-4 py-2.5 bg-teal-600 text-white font-medium rounded-lg
                     hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 
                     focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed
                     transition-colors duration-150"
        >
          {submitting ? 'Creating...' : 'Create Treatment Plan'}
        </button>
      </div>
    </form>
  );
}
