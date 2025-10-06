import { ArrowUpDown, ArrowUp, ArrowDown, ExternalLink } from 'lucide-react';
import { Company, SortField, SortDirection } from '../types/company';

interface CompanyTableProps {
  companies: Company[];
  sortField: SortField;
  sortDirection: SortDirection;
  onSort: (field: SortField) => void;
}

export const CompanyTable = ({
  companies,
  sortField,
  sortDirection,
  onSort,
}: CompanyTableProps) => {
  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-4 h-4" />;
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="w-4 h-4" />
    ) : (
      <ArrowDown className="w-4 h-4" />
    );
  };

  const SortButton = ({ field, label }: { field: SortField; label: string }) => (
    <button
      onClick={() => onSort(field)}
      className="flex items-center gap-2 font-semibold text-slate-700 hover:text-slate-900 transition-colors group"
    >
      {label}
      <span className={sortField === field ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}>
        {getSortIcon(field)}
      </span>
    </button>
  );

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-left">
                <SortButton field="name" label="Company" />
              </th>
              <th className="px-6 py-4 text-left">
                <SortButton field="industry" label="Industry" />
              </th>
              <th className="px-6 py-4 text-left">
                <SortButton field="location" label="Location" />
              </th>
              <th className="px-6 py-4 text-left">
                <SortButton field="employee_count" label="Employees" />
              </th>
              <th className="px-6 py-4 text-left">
                <SortButton field="founded_year" label="Founded" />
              </th>
              <th className="px-6 py-4 text-left">
                <span className="font-semibold text-slate-700">Website</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {companies.map((company) => (
              <tr
                key={company.id}
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium text-slate-900">{company.name}</div>
                    <div className="text-sm text-slate-500 mt-0.5 line-clamp-1">
                      {company.description}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-block px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                    {company.industry}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600">{company.location}</td>
                <td className="px-6 py-4 text-slate-600">
                  {company.employee_count.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-slate-600">{company.founded_year}</td>
                <td className="px-6 py-4">
                  {company.website && (
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium"
                    >
                      Visit
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
