import { memo } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ProductFiltersProps, ProductFilterState, ProductSortOption } from "./product-search-types";

const sortOptions: { value: ProductSortOption; label: string }[] = [
  { value: "rating-desc", label: "بالاترین امتیاز" },
  { value: "rating-asc", label: "پایین‌ترین امتیاز" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
  { value: "title-asc", label: "مرتب‌سازی الف تا ی" },
  { value: "title-desc", label: "مرتب‌سازی ی تا الف" },
];

const numberFormatter = new Intl.NumberFormat("fa-IR");

const ProductFiltersPanelComponent = ({ state, meta, categories, onChange, onReset }: ProductFiltersProps) => {
  const priceRange = state.priceRange ?? (meta ? [meta.priceRange.min, meta.priceRange.max] : [0, 0]);
  const minRating = state.minRating ?? meta?.ratingRange.min ?? 0;

  const updateState = (updater: (prev: ProductFilterState) => ProductFilterState) => {
    onChange(updater(state));
  };

  const applyPartial = (partial: Partial<ProductFilterState>) => {
    onChange({ ...state, ...partial });
  };

  const toggleCategory = (category: string) => {
    if (category === "همه") {
      onReset();
      return;
    }

    const exists = state.categories.includes(category);
    const nextCategories = exists
      ? state.categories.filter((item) => item !== category)
      : [...state.categories, category];
    applyPartial({ categories: nextCategories });
  };

  const activeFilters: { key: string; label: string; clear(): void }[] = [];
  if (state.search.trim()) {
    activeFilters.push({
      key: "search",
      label: `جستجو: ${state.search}`,
      clear: () => applyPartial({ search: "" }),
    });
  }
  if (state.categories.length) {
    activeFilters.push({
      key: "categories",
      label: `دسته‌ها: ${state.categories.join("، ")}`,
      clear: () => applyPartial({ categories: [] }),
    });
  }
  if (state.priceRange) {
    const [min, max] = state.priceRange;
    activeFilters.push({
      key: "price",
      label: `قیمت: ${numberFormatter.format(min)} تا ${numberFormatter.format(max)} تومان`,
      clear: () => applyPartial({ priceRange: meta ? [meta.priceRange.min, meta.priceRange.max] : null }),
    });
  }
  if (state.minRating !== null && state.minRating !== (meta?.ratingRange.min ?? 0)) {
    activeFilters.push({
      key: "rating",
      label: `حدا��ل امتیاز: ${state.minRating}`,
      clear: () => applyPartial({ minRating: meta?.ratingRange.min ?? 0 }),
    });
  }
  if (state.sort !== "rating-desc") {
    const option = sortOptions.find((item) => item.value === state.sort);
    if (option) {
      activeFilters.push({
        key: "sort",
        label: `مرتب‌سازی: ${option.label}`,
        clear: () => applyPartial({ sort: "rating-desc" }),
      });
    }
  }

  return (
    <div className="space-y-4 rounded-2xl border bg-card/80 p-4 shadow-sm backdrop-blur">
      <div className="flex flex-col items-stretch justify-between gap-3 md:flex-row md:items-center">
        <div className="text-right">
          <h3 className="text-lg font-semibold">جستجوی پیشرفته</h3>
          <p className="mt-1 text-sm text-muted-foreground">نام محصول، دسته‌بندی، قیمت و امتیاز را فیلتر کنید.</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onReset} className="self-end md:self-auto">
          حذف فیلترها
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-muted-foreground sm:block" />
        <Input
          value={state.search}
          onChange={(event) => applyPartial({ search: event.target.value })}
          placeholder="جستجوی محصول، برند یا دسته‌بندی"
          className="pr-4 text-right sm:pl-9"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-right text-sm font-medium text-muted-foreground">دسته‌بندی‌ها</Label>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button
            variant={state.categories.length === 0 ? "default" : "outline"}
            size="sm"
            onClick={() => toggleCategory("همه")}
            className="rounded-full"
          >
            همه
          </Button>
          {categories
            .filter((category) => category !== "همه")
            .map((category) => (
              <Button
                key={category}
                variant={state.categories.includes(category) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleCategory(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 text-right">
          <Label className="text-sm font-medium text-muted-foreground">بازه قیمت (تومان)</Label>
          <Slider
            min={meta?.priceRange.min ?? 0}
            max={meta?.priceRange.max ?? 0}
            step={50000}
            value={[priceRange[0], priceRange[1]]}
            onValueChange={(value) => applyPartial({ priceRange: [value[0], value[1]] })}
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{numberFormatter.format(priceRange[0])}</span>
            <span>{numberFormatter.format(priceRange[1])}</span>
          </div>
        </div>

        <div className="space-y-3 text-right">
          <Label className="text-sm font-medium text-muted-foreground">حداقل امتیاز کاربران</Label>
          <Slider
            min={meta?.ratingRange.min ?? 0}
            max={meta?.ratingRange.max ?? 5}
            step={0.5}
            value={[minRating]}
            onValueChange={(value) => applyPartial({ minRating: value[0] })}
          />
          <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
            <Badge variant="secondary">{minRating.toFixed(1)}</Badge>
            <span>یا بیشتر</span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 text-right">
          <Label className="text-sm font-medium text-muted-foreground">مرتب‌سازی</Label>
          <Select value={state.sort} onValueChange={(value) => applyPartial({ sort: value as ProductSortOption })}>
            <SelectTrigger>
              <SelectValue placeholder="انتخاب مرتب‌سازی" />
            </SelectTrigger>
            <SelectContent align="end">
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {activeFilters.length > 0 && (
          <div className="space-y-2 text-right">
            <Label className="text-sm font-medium text-muted-foreground">فیلترهای فعال</Label>
            <div className="flex flex-wrap items-center justify-end gap-2">
              {activeFilters.map((filter) => (
                <Badge
                  key={filter.key}
                  variant="secondary"
                  className="flex cursor-pointer items-center gap-1"
                  onClick={filter.clear}
                >
                  <span>{filter.label}</span>
                  <X className="h-3 w-3" />
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const ProductFiltersPanel = memo(ProductFiltersPanelComponent);
