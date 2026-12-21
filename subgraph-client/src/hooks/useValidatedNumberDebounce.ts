import { useState } from "react";
import { useDebounce } from "./useDebounce";

export function useValidatedNumberDebounce(delay: number) {
  const [input, setInput] = useState({ value: "", revision: 0 });
  const search = useDebounce(input, delay);
  const isValid = /^\d*$/.test(search.value);

  return {
    value: input.value,
    setValue: (value: string) => setInput((previous) => ({ value, revision: previous.revision + 1 })),
    revision: search.revision,
    validatedSearch: isValid ? search.value : "",
    searchError: isValid ? null : "Please enter a valid numeric ID",
  };
}
