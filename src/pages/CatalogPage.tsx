import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, X } from 'lucide-react';
import { ProductCard } from '@/src/components/ProductCard';
import { useAuth } from '@/src/contexts/AuthContext';
import { useCatalog } from '@/src/hooks/useCatalog';
import {
  fetchUserFavorites,
  toggleFavoriteProduct,
} from '@/src/services/firestoreService';
import type { Favorite, Product, ProductCondition } from '@/src/types/domain';

export function CatalogPage() {
  const { data, loading, error } = useCatalog();
  const { firebaseUser } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [queryText, setQueryText] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('categoria') || 'Todas',
  );
  const [selectedBrand, setSelectedBrand] = useState('Todas');
  const [selectedCondition, setSelectedCondition] = useState<'Todas' | ProductCondition>(
    'Todas',
  );
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'views'>(
    'featured',
  );
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  useEffect(() => {
    const qParam = searchParams.get('q');
    const catParam = searchParams.get('categoria');
    if (qParam !== null) setQueryText(qParam);
    if (catParam !== null) setSelectedCategory(catParam);
  }, [searchParams]);

  useEffect(() => {
    if (!firebaseUser) {
      setFavorites([]);
      return;
    }
    fetchUserFavorites(firebaseUser.uid)
      .then(setFavorites)
      .catch(() => {});
  }, [firebaseUser]);

  const handleToggleFav = async (product: Product) => {
    if (!firebaseUser || product.isDemo) return;
    const existing = favorites.find((f) => f.productId === product.id);
    const added = await toggleFavoriteProduct(firebaseUser.uid, product.id, existing);
    if (added) {
      setFavorites((prev) => [
        ...prev,
        {
          id: `${firebaseUser.uid}_${product.id}`,
          userId: firebaseUser.uid,
          productId: product.id,
          createdAt: new Date().toISOString(),
        },
      ]);
    } else {
      setFavorites((prev) => prev.filter((f) => f.productId !== product.id));
    }
  };

  const filteredProducts = useMemo(() => {
    const list = data?.products ?? [];
    const maxVal = maxPrice ? Number(maxPrice) : Infinity;
    const q = queryText.trim().toLowerCase();

    return list
      .filter((p) => {
        if (selectedCategory !== 'Todas' && p.categoryName !== selectedCategory) {
          return false;
        }
        if (selectedBrand !== 'Todas' && p.brandName !== selectedBrand) {
          return false;
        }
        if (selectedCondition !== 'Todas' && p.condition !== selectedCondition) {
          return false;
        }
        if (onlyAvailable && !p.available) {
          return false;
        }
        if (Number.isFinite(maxVal) && p.showPrice && p.price > maxVal) {
          return false;
        }
        if (q) {
          const hay = `${p.name} ${p.brandName} ${p.model} ${p.categoryName} ${p.description}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'views') return (b.viewsCount || 0) - (a.viewsCount || 0);
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
  }, [
    data?.products,
    queryText,
    selectedCategory,
    selectedBrand,
    selectedCondition,
    onlyAvailable,
    maxPrice,
    sortBy,
  ]);

  const resetFilters = () => {
    setQueryText('');
    setSelectedCategory('Todas');
    setSelectedBrand('Todas');
    setSelectedCondition('Todas');
    setOnlyAvailable(false);
    setMaxPrice('');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-800 pb-6">
        <div className="space-y-1">
          <h1 className="font-display text-4xl font-bold text-white tracking-tight">
            Catálogo Digital JM Drums
          </h1>
          <p className="text-sm text-zinc-400">
            Instrumentos, caixas, pratos, peles, ferragens e peças cadastradas no showroom.
          </p>
        </div>
        <div className="text-xs font-mono text-zinc-400 tabular-nums">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'item encontrado' : 'itens encontrados'}
        </div>
      </div>

      {data?.usingDemoFallback && (
        <div className="p-4 rounded-lg border border-amber-800/60 bg-amber-950/20 text-xs text-amber-200">
          Exibindo itens fictícios de demonstração. Produtos reais cadastrados pelo administrador no Painel Administrativo substituirão automaticamente esta lista.
        </div>
      )}

      {/* Filters Toolbar */}
      <div className="p-4 rounded-lg border border-zinc-800 bg-[#141418] space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Pesquisar por nome, modelo ou marca..."
              className="w-full pl-9 pr-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-red-500 outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filtrar por categoria"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 focus:border-red-500 outline-none"
            >
              <option value="Todas">Todas categorias</option>
              {(data?.categories ?? []).map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filtrar por marca"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 focus:border-red-500 outline-none"
            >
              <option value="Todas">Todas marcas</option>
              {(data?.brands ?? []).map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filtrar por condição"
              value={selectedCondition}
              onChange={(e) =>
                setSelectedCondition(e.target.value as 'Todas' | ProductCondition)
              }
              className="w-full px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 focus:border-red-500 outline-none"
            >
              <option value="Todas">Qualquer condição</option>
              <option value="Novo">Novo</option>
              <option value="Seminovo">Seminovo</option>
              <option value="Vintage">Vintage</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Ordenar catálogo"
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'views',
                )
              }
              className="w-full px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 focus:border-red-500 outline-none"
            >
              <option value="featured">Em destaque</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
              <option value="views">Mais consultados</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-zinc-800/70">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="rounded border-zinc-700 bg-zinc-950 text-red-600 focus:ring-red-600"
              />
              Somente disponíveis em estoque
            </label>

            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-400">Preço máximo (R$):</span>
              <input
                type="number"
                min={0}
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Ex: 8000"
                className="w-28 px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-xs text-white tabular-nums"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
            Limpar filtros
          </button>
        </div>
      </div>

      {/* Product Grid */}
      {error ? (
        <div className="p-8 rounded-lg border border-red-900/60 bg-red-950/20 text-sm text-red-300">
          {error}
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-80 rounded-lg bg-[#141418] border border-zinc-800 animate-pulse"
            />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="p-12 rounded-lg border border-zinc-800 bg-[#141418] text-center space-y-3">
          <Filter className="w-8 h-8 text-zinc-600 mx-auto" />
          <h2 className="font-display text-2xl font-bold text-white">
            Nenhum instrumento encontrado
          </h2>
          <p className="text-sm text-zinc-400 max-w-md mx-auto">
            Ajuste os filtros aplicados ou fale com nossa equipe para consultar itens recém-chegados ao showroom.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-500 text-white text-xs font-semibold"
          >
            Restaurar catálogo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.some((f) => f.productId === product.id)}
              onToggleFavorite={firebaseUser && !product.isDemo ? handleToggleFav : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
