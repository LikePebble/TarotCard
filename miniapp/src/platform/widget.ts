import { send } from "./native";
import { todayReading, widgetData } from "./today";
import type { MiniStore } from "../store/types";
import type { Route } from "../route-stack";

export function syncWidget(store: MiniStore) {
  send(`widget:${JSON.stringify(widgetData(store.readings, new Date()))}`);
}

export function connectWidget(store: MiniStore, navigate: (target: Route) => void) {
  function open() {
    const reading = todayReading(store.readings, new Date());
    navigate(reading ? { name: "result", readingId: reading.id } : { name: "focus" });
  }
  window.addEventListener("arca-today", open);
  send("widget:ready");
  return () => window.removeEventListener("arca-today", open);
}
