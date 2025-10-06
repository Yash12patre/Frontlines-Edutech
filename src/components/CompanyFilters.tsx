import { Search, Filter } from 'lucide-react';
import { CompanyFilters as Filters } from '../types/company';

interface CompanyFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Partial<Filters>) => void;
  industries: string[];
  locations: string[];
}

export const CompanyFilters = ({
  filters,
  onFiltersChange,
  industries,
  locations,
}: CompanyFiltersProps) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-slate-600" />
        <h2 className="text-lg font-semibold text-slate-900">Filters</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <label htmlFor="search" className="block text-sm font-medium text-slate-700 mb-2">
            Search
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="search"
              type="text"
              placeholder="Search companies..."
              value={filters.search}
              onChange={(e) => onFiltersChange({ search: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div>
          <label htmlFor="industry" className="block text-sm font-medium text-slate-700 mb-2">
            Industry
          </label>
          <select
            id="industry"
            value={filters.industry}
            onChange={(e) => onFiltersChange({ industry: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
          >
            <option value="">All Industries</option>
            {industries.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium text-slate-700 mb-2">
            Location
          </label>
          <select
            id="location"
            value={filters.location}
            onChange={(e) => onFiltersChange({ location: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
          >
            <option value="">All Locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>
      </div>

      {(filters.search || filters.industry || filters.location) && (
        <button
          onClick={() =>
            onFiltersChange({ search: '', industry: '', location: '' })
          }
          className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
};
