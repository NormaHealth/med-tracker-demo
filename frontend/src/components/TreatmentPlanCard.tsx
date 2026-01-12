import type { TreatmentPlan } from '../types';

interface TreatmentPlanCardProps {
  plan: TreatmentPlan;
}

export function TreatmentPlanCard({ plan }: TreatmentPlanCardProps) {
  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200 
                    hover:border-slate-300 hover:shadow-sm transition-all duration-150">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-slate-900 text-lg">{plan.conditionName}</h3>
          <p className="text-sm text-slate-400 mt-1">
            Created {new Date(plan.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </p>
        </div>
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium 
                         bg-indigo-50 text-indigo-700 border border-indigo-100">
          {plan.medications.length} medication{plan.medications.length !== 1 ? 's' : ''}
        </span>
      </div>
      <ul className="mt-4 space-y-2">
        {plan.medications.map((med) => (
          <li
            key={med.id}
            className="flex items-center text-sm text-slate-600 bg-slate-50 
                       rounded-lg px-3 py-2"
          >
            <span className="w-2 h-2 rounded-full bg-teal-500 mr-3"></span>
            <span className="font-medium text-slate-700">{med.name}</span>
            <span className="mx-2 text-slate-300">—</span>
            <span className="font-mono text-xs text-slate-500">{med.dosage}</span>
            <span className="ml-auto text-slate-400 text-xs">{med.frequency}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
