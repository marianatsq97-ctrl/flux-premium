import { useContext } from "react";
import { DBContext } from "./db-context.js";

export function useDB() {
  const ctx = useContext(DBContext);
  if (!ctx) throw new Error("useDB must be used inside DBProvider");
  return ctx;
}
