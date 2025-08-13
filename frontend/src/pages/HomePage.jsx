import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Filter, Grid, List, SlidersHorizontal, Loader2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { cartManager } from '../data/mock';
import { useToast } from '../hooks/use-toast';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';

const HomePage = ({ searchQuery, cartItemCount, setCartItemCount }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: [0, 100],
    sizes: [],
    colors: [],
    inStock: false,
    rating: 0
  });

  const { toast } = useToast();

  // Prepare API filters
  const apiFilters = useMemo(() => {
    let apiFilter = {
      sortBy: sortBy
    };

    // Add search query
    if (searchQuery) {
      apiFilter.search = searchQuery;
    }

    // Add selected category
    if (selectedCategory !== 'all') {
      apiFilter.category = selectedCategory;
    }

    // Add filter-based category (if any categories selected in filter)
    if (filters.categories.length > 0) {
      apiFilter.category = filters.categories[0]; // Use first selected category
    }

    // Add price range
    if (filters.priceRange) {
      apiFilter.minPrice = filters.priceRange[0];
      apiFilter.maxPrice = filters.priceRange[1];
    }

    // Add stock filter
    if (filters.inStock) {
      apiFilter.inStock = true;
    }

    return apiFilter;
  }, [searchQuery, selectedCategory, sortBy, filters]);

  // Fetch data using hooks
  const { products, loading: productsLoading, error: productsError } = useProducts(apiFilters);
  const { categories, loading: categoriesLoading } = useCategories();

  // Transform product data to match expected format
  const transformedProducts = useMemo(() => {
    return (products || []).map(product => ({
      ...product,
      id: product.product_id,
      originalPrice: product.original_price,
      inStock: product.in_stock,
      image: product.images[0] // Use first image as main image
    }));
  }, [products]);

  const finalProducts = useMemo(() => {
    let filtered = [...transformedProducts];

    // Apply size filter
    if (filters.sizes.length > 0) {
      filtered = filtered.filter(product => 
        filters.sizes.some(size => product.sizes.includes(size))
      );
    }

    // Apply color filter
    if (filters.colors.length > 0) {
      filtered = filtered.filter(product => 
        filters.colors.some(color => product.colors.includes(color))
      );
    }

    // Apply rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.rating);
    }

    return filtered;
  }, [transformedProducts, filters]);

  const handleAddToCart = (product) => {
    cartManager.addItem(product);
    setCartItemCount(cartManager.getItemCount());
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.categories.length > 0) count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 100) count++;
    if (filters.sizes.length > 0) count++;
    if (filters.colors.length > 0) count++;
    if (filters.inStock) count++;
    if (filters.rating > 0) count++;
    return count;
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-50 to-red-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Custom Pet Apparel
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Express your love for your furry friends with personalized shirts and hoodies. 
            Upload photos, add custom text, and create something unique!
          </p>
          <Button 
            size="lg" 
            className="bg-[rgb(255,113,48)] hover:bg-[rgb(235,93,28)] text-white px-8 py-3 text-lg"
          >
            Start Customizing
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <FilterSidebar
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            filters={filters}
            onFiltersChange={setFilters}
            className="lg:w-80"
          />

          {/* Main Content Area */}
          <div className="flex-1">
            {/* Category Navigation */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((category) => (
                <Badge
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  className={`cursor-pointer px-4 py-2 ${
                    selectedCategory === category.id
                      ? 'bg-[rgb(255,113,48)] hover:bg-[rgb(235,93,28)]'
                      : 'hover:bg-[rgb(255,113,48)] hover:text-white'
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.name}
                </Badge>
              ))}
            </div>

            {/* Controls Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 p-4 bg-white rounded-lg shadow-sm">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsFilterOpen(true)}
                  className="lg:hidden"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge className="ml-2 bg-[rgb(255,113,48)] text-white">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>

                <div className="hidden sm:flex items-center gap-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                  {finalProducts.length} products found
                </span>
                
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Loading State */}
            {productsLoading && (
              <div className="flex justify-center items-center py-16">
                <Loader2 className="w-8 h-8 animate-spin text-[rgb(255,113,48)]" />
                <span className="ml-2 text-gray-600">Loading products...</span>
              </div>
            )}

            {/* Error State */}
            {productsError && (
              <div className="text-center py-16">
                <div className="text-red-400 text-6xl mb-4">⚠️</div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">Error loading products</h3>
                <p className="text-gray-500">{productsError}</p>
              </div>
            )}

            {/* Products Grid */}
            {!productsLoading && !productsError && (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {finalProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}

            {finalProducts.length === 0 && !productsLoading && !productsError && (
              {finalProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>

            {finalProducts.length === 0 && !productsLoading && (
              <div className="text-center py-16">
                <div className="text-gray-400 text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
                <p className="text-gray-500">Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;