import { type FC } from "react";
import type { ReactAutocompleteProps } from "./types";
import { useReactAutocomplete } from "./useReactAutocomplete";

const ReactAutocomplete: FC<ReactAutocompleteProps> = ({
  placeholder = "Search...",
  loading = false,
  options = [],
  onSearch = () => {},
  onSelect = () => {},
  getOptionLabel,
  getOptionValue,
  debounceMs = 1000,
  MinChars = 3,
  selected,
}) => {
  const {
    query,
    handleSearch,
    handleSelect,
    defaultGetOptionLabel,
    defaultGetOptionValue,
    handleBlur,
  } = useReactAutocomplete({
    onSearch,
    onSelect,
    getOptionLabel,
    debounceMs,
    MinChars,
    selected,
  });

  return (
    <div>
      <input
        placeholder={placeholder}
        onChange={handleSearch}
        value={query}
        onBlur={handleBlur}
      />
      {loading && <span>Loading...</span>}
      {options.length === 0 && !loading && query.length > 0 && (
        <span>No results found</span>
      )}
      {options.length > 0 && (
        <div>
          <span>
            {`Found: ${options.length} result${options.length > 1 ? "s" : ""}`}
          </span>
          <ul>
            {options?.map((option) => {
              const label =
                getOptionLabel?.(option) || defaultGetOptionLabel(option);
              const value =
                getOptionValue?.(option) || defaultGetOptionValue(option);
              return (
                <li key={value} onClick={() => handleSelect(option)}>
                  {label}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ReactAutocomplete;
