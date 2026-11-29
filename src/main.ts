import { createChart } from "lightweight-charts";
import { AddIndicator } from "./AddIndicator";
import { FetchCandles } from "./candles/FetchCandles";
import { HttpGet } from "./candles/HttpGet";
import type { Timeframe } from "./candles/Timeframe";
import type { ChartState } from "./ChartState";
import { createPriceChart } from "./chart/createPriceChart";
import { DrawCandles } from "./chart/DrawCandles";
import { DrawIndicators } from "./chart/DrawIndicators";
import { calculateEma } from "./indicators/calculateEma";
import { calculateRsi } from "./indicators/calculateRsi";
import { calculateSma } from "./indicators/calculateSma";
import { defaultPeriods } from "./indicators/defaultPeriods";
import type { IndicatorKind } from "./indicators/IndicatorKind";
import { RemoveIndicator } from "./RemoveIndicator";
import { ReadApiKey } from "./settings/ReadApiKey";
import { SaveApiKey } from "./settings/SaveApiKey";
import { ShowChart } from "./ShowChart";
import { SubmitApiKey } from "./SubmitApiKey";
import { RenderIndicatorList } from "./ui/RenderIndicatorList";
import { ShowMessage } from "./ui/ShowMessage";
import { ToggleKeyForm } from "./ui/ToggleKeyForm";

const keyForm = document.getElementById("key-form") as HTMLFormElement;
const timeframeSelect = document.getElementById("timeframe") as HTMLSelectElement;
const selectedTimeframe = () => timeframeSelect.value as Timeframe;
const priceChart = createPriceChart(createChart, document.getElementById("chart")!);
const state: ChartState = { candles: [], indicators: [], nextId: 1 };
const showMessage = new ShowMessage(document.getElementById("message")!);
const drawIndicators = new DrawIndicators(priceChart.chart, { sma: calculateSma, ema: calculateEma, rsi: calculateRsi });

const showChart = new ShowChart(
  new ReadApiKey(localStorage),
  new FetchCandles(new HttpGet(fetch.bind(globalThis))),
  new DrawCandles(priceChart.candleSeries),
  new ToggleKeyForm(keyForm),
  showMessage,
  state,
  drawIndicators,
);

const submitApiKey = new SubmitApiKey(new SaveApiKey(localStorage), showChart);

keyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitApiKey.execute((document.getElementById("api-key") as HTMLInputElement).value, selectedTimeframe());
});

const indicatorForm = document.getElementById("indicator-form") as HTMLFormElement;
const indicatorKind = document.getElementById("indicator-kind") as HTMLSelectElement;
const indicatorPeriod = document.getElementById("indicator-period") as HTMLInputElement;
const indicatorList = document.getElementById("indicator-list")!;
const renderIndicatorList = new RenderIndicatorList(indicatorList);
const addIndicator = new AddIndicator(state, drawIndicators, renderIndicatorList, showMessage);
const removeIndicator = new RemoveIndicator(state, drawIndicators, renderIndicatorList);

indicatorList.addEventListener("click", (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button[data-remove]");
  if (button) {
    removeIndicator.execute(Number(button.dataset.remove));
  }
});

indicatorKind.addEventListener("change", () => {
  indicatorPeriod.value = String(defaultPeriods[indicatorKind.value as IndicatorKind]);
});

indicatorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addIndicator.execute(indicatorKind.value as IndicatorKind, Number(indicatorPeriod.value));
});

timeframeSelect.addEventListener("change", () => showChart.execute(selectedTimeframe()));

showChart.execute(selectedTimeframe());
