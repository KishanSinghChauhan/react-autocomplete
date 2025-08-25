export type ReactAutocompleteProps<T = any> = {
  placeholder?: string;
  onSearch?: (query: string, signal?: AbortSignal) => void;
  onSelect?: (option: T) => void;
  options: (T | string | number)[];
  selected: T;
  loading?: boolean;
  error?: string;
  getOptionLabel?: (item: T) => string;
  getOptionValue?: (item: T) => string | number;
  debounceMs?: number;
  MinChars?: number;
};
