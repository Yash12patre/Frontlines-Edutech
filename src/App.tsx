import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { useCompanies } from './hooks/useCompanies';
import { CompanyFilters } from './components/CompanyFilters';
import { CompanyTable } from './components/CompanyTable';
import { CompanyCard } from './components/CompanyCard';
import { Pagination } from './components/Pagination';
import { ViewToggle } from './components/ViewToggle';
import { LoadingState } from './components/LoadingState';
import { ErrorState } from './components/ErrorState';
import { EmptyState } from './components/EmptyState';

type ViewMode = 'grid' | 'table';

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const {
    companies,
    loading,
    error,
    filters,
    updateFilters,
    sortField,
    sortDirection,
    updateSort,
    currentPage,
    setCurrentPage,
    totalPages,
    totalResults,
    uniqueIndustries,
    uniqueLocations,
  } = useCompanies();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Companies Directory</h1>
              <p className="text-slate-600 mt-1">Explore and filter companies by industry, location, and more</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <CompanyFilters
            filters={filters}
            onFiltersChange={updateFilters}
            industries={uniqueIndustries}
            locations={uniqueLocations}
          />

          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-600">
              <span className="font-semibold text-slate-900">{totalResults}</span> {totalResults === 1 ? 'company' : 'companies'} found
            </div>
            <ViewToggle viewMode={viewMode} onViewModeChange={setViewMode} />
          </div>

          {loading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState message={error} />
          ) : companies.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              {viewMode === 'table' ? (
                <CompanyTable
                  companies={companies}
                  sortField={sortField}
                  sortDirection={sortDirection}
                  onSort={updateSort}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {companies.map((company) => (
                    <CompanyCard key={company.id} company={company} />
                  ))}
                </div>
              )}

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                totalResults={totalResults}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
