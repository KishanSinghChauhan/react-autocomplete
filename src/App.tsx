import { useCallback, useState } from "react";
import ReactAutocomplete from "./ReactAutocomplete";
// import { searchUsersAsync } from "./constant";

function App() {
  const [items, setItems] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleSearch = useCallback(
    async (query: string, signal?: AbortSignal) => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users?q=${query}`,
          { signal }
        );
        const data = await response.json();
        setItems(data);
      } catch (error: any) {
        if (error.name !== "AbortError") {
          console.error("Error fetching data:", error);
        }
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleSelect = useCallback((option: any) => {
    setSelected(option);
  }, []);

  return (
    <ReactAutocomplete
      options={items}
      selected={selected}
      onSearch={handleSearch}
      loading={loading}
      onSelect={(option) => handleSelect(option)}
      getOptionLabel={(item) => item.name}
      getOptionValue={(item) => item.id}
      MinChars={2}
    />
  );
}

export default App;
