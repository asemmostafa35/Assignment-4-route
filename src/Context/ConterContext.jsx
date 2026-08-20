import { createContext, useState } from "react";

export let CounterContext = createContext();

export function CounterContextProvider(props) {
  const [counter, setcounter] = useState(0);

  return (
    <CounterContext.Provider value={{ counter, setcounter }}>
      {props.children}
    </CounterContext.Provider>
  );
}
