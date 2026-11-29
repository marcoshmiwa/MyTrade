export function validatePeriod(period: number, candleCount: number): string | null {
  if (candleCount === 0) {
    return "Load the chart before adding an indicator.";
  }
  if (!Number.isInteger(period) || period < 1 || period > candleCount) {
    return `Period must be a whole number from 1 to ${candleCount}.`;
  }
  return null;
}
