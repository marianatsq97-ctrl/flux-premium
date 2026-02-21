import React, { useEffect, useState } from "react";
import { loadDB, saveDB } from "./db";
import { DBContext } from "./db-context.js";

export function DBProvider({ children }) {
  const [db, setDB] = useState(() => loadDB());

  useEffect(() => {
    saveDB(db);
  }, [db]);

  return <DBContext.Provider value={{ db, setDB }}>{children}</DBContext.Provider>;
}
