import { useCallback, useEffect, useRef, useState } from "react";
import { useDebounce } from "./useDebounce";
import type { ReactAutocompleteProps } from "./types";

export const useReactAutocomplete = (
  props: Partial<ReactAutocompleteProps>
) => {
  const {
    onSearch = () => {},
    onSelect = () => {},
    getOptionLabel,
    debounceMs = 1000,
    MinChars = 3,
    selected,
  } = props;

  const defaultGetOptionLabel = (item: any): string => {
    if (item == null) return "";

    if (typeof item === "string" || typeof item === "number")
      return String(item);

    if ("label" in item) return String(item.label);
    if ("name" in item) return String(item.name);
    if ("title" in item) return String(item.title);

    for (const key in item) {
      if (typeof item[key] === "string" || typeof item[key] === "number") {
        return String(item[key]);
      }
    }

    console.warn(
      "Autocomplete: Could not resolve option label. Consider passing getOptionLabel."
    );
    return JSON.stringify(item);
  };

  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, debounceMs);
  const controllerRef = useRef<AbortController | null>(null);
  const isSelecting = useRef<Boolean>(false);
  const isUserEditing = useRef<Boolean>(false);

  const defaultGetOptionValue = useCallback((item: any): string | number => {
    if (item == null) return "";

    if (typeof item === "string" || typeof item === "number") return item;

    if ("value" in item) return item.value;
    if ("id" in item) return item.id;
    if ("key" in item) return item.key;

    return defaultGetOptionLabel(item);
  }, []);

  useEffect(() => {
    if (selected && !isUserEditing.current) {
      setQuery(getOptionLabel?.(selected) || defaultGetOptionLabel(selected));
    }
  }, [selected, getOptionLabel]);

  useEffect(() => {
    if (
      debouncedQuery.length >= MinChars &&
      (!selected ||
        debouncedQuery !==
          (getOptionLabel?.(selected) || defaultGetOptionLabel(selected)))
    ) {
      if (isSelecting.current) {
        isSelecting.current = false;
        return;
      }
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
      const controller = new AbortController();
      controllerRef.current = controller;
      onSearch(debouncedQuery, controller.signal);
    }
  }, [debouncedQuery, MinChars, selected]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    isUserEditing.current = true;
    const value = e.target.value;
    setQuery(value);
  };

  const handleSelect = (option: any) => {
    isUserEditing.current = false;
    isSelecting.current = true;
    setQuery(getOptionLabel?.(option) || defaultGetOptionLabel(option));
    onSelect(option);
  };

  const handleBlur = () => {
    if (!selected) {
      isUserEditing.current = false;
      setQuery("");
      onSelect(null);
      return;
    }
    const selectedLabel =
      getOptionLabel?.(selected) || defaultGetOptionLabel(selected);
    if (selected && query !== selectedLabel) {
      handleSearch({ target: { value: selectedLabel } } as any);
    }
  };

  return {
    query,
    handleSearch,
    handleSelect,
    defaultGetOptionLabel,
    defaultGetOptionValue,
    handleBlur,
  };
};
