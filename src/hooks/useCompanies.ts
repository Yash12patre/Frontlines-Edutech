import { useState, useEffect, useMemo } from 'react';
import { Company, CompanyFilters, SortField, SortDirection } from '../types/company';
import { mockCompanies } from '../data/mockCompanies';

const ITEMS_PER_PAGE = 10;

export const useCompanies = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<CompanyFilters>({
    search: '',
    industry: '',
    location: '',
  });
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 500));
        setCompanies(mockCompanies);
        setError(null);
      } catch (err) {
        setError('Failed to load companies');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const matchesSearch =
        filters.search === '' ||
        company.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        company.description.toLowerCase().includes(filters.search.toLowerCase());

      const matchesIndustry =
        filters.industry === '' || company.industry === filters.industry;

      const matchesLocation =
        filters.location === '' || company.location === filters.location;

      return matchesSearch && matchesIndustry && matchesLocation;
    });
  }, [companies, filters]);

  const sortedCompanies = useMemo(() => {
    const sorted = [...filteredCompanies].sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = (bValue as string).toLowerCase();
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [filteredCompanies, sortField, sortDirection]);

  const paginatedCompanies = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return sortedCompanies.slice(startIndex, endIndex);
  }, [sortedCompanies, currentPage]);

  const totalPages = Math.ceil(sortedCompanies.length / ITEMS_PER_PAGE);

  const updateFilters = (newFilters: Partial<CompanyFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setCurrentPage(1);
  };

  const updateSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  const uniqueIndustries = useMemo(() => {
    return Array.from(new Set(companies.map((c) => c.industry))).sort();
  }, [companies]);

  const uniqueLocations = useMemo(() => {
    return Array.from(new Set(companies.map((c) => c.location))).sort();
  }, [companies]);

  return {
    companies: paginatedCompanies,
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
    totalResults: sortedCompanies.length,
    uniqueIndustries,
    uniqueLocations,
  };
};
