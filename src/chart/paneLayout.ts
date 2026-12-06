import { chartLayout } from "./chartLayout";
import type { PlotArea } from "./PlotArea";

export function paneLayout(size: { width: number; height: number }, hasPanel: boolean): { price: PlotArea; panel: PlotArea | null } {
  const width = size.width - chartLayout.priceAxisWidth;
  const height = size.height - chartLayout.timeAxisHeight;
  if (!hasPanel) {
    return { price: { left: 0, top: 0, width, height }, panel: null };
  }
  const priceHeight = Math.round(height * (1 - chartLayout.panelShare));
  return {
    price: { left: 0, top: 0, width, height: priceHeight },
    panel: { left: 0, top: priceHeight, width, height: height - priceHeight },
  };
}
