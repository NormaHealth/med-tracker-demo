import type { Prescription } from '../types';

interface PrescriptionListProps {
  prescriptions: Prescription[];
  loading: boolean;
}

export function PrescriptionList({ prescriptions, loading }: PrescriptionListProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse bg-white rounded-xl p-5 border border-slate-200">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <div className="h-5 bg-slate-200 rounded w-32"></div>
                <div className="h-4 bg-slate-100 rounded w-48"></div>
                <div className="h-4 bg-slate-100 rounded w-40"></div>
              </div>
              <div className="h-6 bg-slate-200 rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (prescriptions.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
        <div className="text-slate-400 text-lg">No prescriptions found</div>
        <p className="text-slate-400 text-sm mt-1">
          This patient doesn't have any active prescriptions.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {prescriptions.map((prescription) => (
        <div
          key={prescription.id}
          className="bg-white rounded-xl p-5 border border-slate-200 
                     hover:border-slate-300 hover:shadow-sm transition-all duration-150"
        >
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-slate-900 text-lg">
                {prescription.medication.name}
              </h3>
              <p className="text-slate-600 mt-1">
                <span className="font-mono text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                  {prescription.medication.dosage}
                </span>
                <span className="mx-2 text-slate-300">•</span>
                <span className="text-slate-500">{prescription.medication.frequency}</span>
              </p>
              <p className="text-sm text-slate-400 mt-2">
                Started {new Date(prescription.startDate).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
                {prescription.endDate && (
                  <> — Ended {new Date(prescription.endDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}</>
                )}
              </p>
            </div>
            {prescription.medication.price !== undefined && (
              <div className="text-right">
                <span className="text-lg font-semibold text-slate-900">
                  ${prescription.medication.price.toFixed(2)}
                </span>
                <p className="text-xs text-slate-400 mt-0.5">per refill</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
