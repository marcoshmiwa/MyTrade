import { createChart } from "lightweight-charts";
import { AddIndicator } from "./AddIndicator";
import { FetchCandles } from "./candles/FetchCandles";
import { HttpGet } from "./candles/HttpGet";
import type { Timeframe } from "./candles/Timeframe";
import type { ChartState } from "./ChartState";
import { createPriceChart } from "./chart/createPriceChart";
import { DrawCandles } from "./chart/DrawCandles";
import { DrawChartCandles } from "./chart/DrawChartCandles";
import { DrawChartIndicators } from "./chart/DrawChartIndicators";
import { DrawIndicators } from "./chart/DrawIndicators";
import type { IDrawCandles } from "./chart/IDrawCandles";
import type { IDrawIndicators } from "./chart/IDrawIndicators";
import type { ChartView } from "./chart/ChartView";
import { PaintShapes } from "./chart/PaintShapes";
import { PanChart } from "./chart/PanChart";
import { RenderChart } from "./chart/RenderChart";
import { ResizeChart } from "./chart/ResizeChart";
import type { Viewport } from "./chart/Viewport";
import { ZoomChart } from "./chart/ZoomChart";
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
const chartContainer = document.getElementById("chart")!;
const state: ChartState = { candles: [], indicators: [], nextId: 1 };
const showMessage = new ShowMessage(document.getElementById("message")!);

// Temporary during M2: `?chart=own` uses MyTrade's own chart engine; P19 makes it the only chart.
let drawCandles: IDrawCandles;
let drawIndicators: IDrawIndicators;
if (new URLSearchParams(location.search).get("chart") === "own") {
  const canvas = document.createElement("canvas");
  chartContainer.append(canvas);
  const context = canvas.getContext("2d")!;
  const size = { width: 0, height: 0 };
  const view: ChartView = { candles: [], lines: [], panel: null, viewport: { from: 0, to: 0, barSpacing: 8 } };
  const renderChart = new RenderChart(size, new PaintShapes(context), view);
  drawCandles = new DrawChartCandles(size, view, renderChart);
  const resizeChart = new ResizeChart(canvas, context, size, view, renderChart);
  new ResizeObserver(([entry]) =>
    resizeChart.execute(entry.contentRect.width, entry.contentRect.height, devicePixelRatio),
  ).observe(chartContainer);
  const zoomChart = new ZoomChart(size, view, renderChart);
  canvas.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      zoomChart.execute(event.offsetX, event.deltaY < 0);
    },
    { passive: false },
  );
  const panChart = new PanChart(size, view, renderChart);
  let drag: { startX: number; startViewport: Viewport } | null = null;
  canvas.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    drag = { startX: event.clientX, startViewport: view.viewport };
  });
  window.addEventListener("pointermove", (event) => {
    if (drag) {
      panChart.execute(drag.startViewport, event.clientX - drag.startX);
    }
  });
  window.addEventListener("pointerup", () => {
    drag = null;
  });
  drawIndicators = new DrawChartIndicators(view, { sma: calculateSma, ema: calculateEma, rsi: calculateRsi }, renderChart);
} else {
  const priceChart = createPriceChart(createChart, chartContainer);
  drawCandles = new DrawCandles(priceChart.candleSeries);
  drawIndicators = new DrawIndicators(priceChart.chart, { sma: calculateSma, ema: calculateEma, rsi: calculateRsi });
}

const showChart = new ShowChart(
  new ReadApiKey(localStorage),
  new FetchCandles(new HttpGet(fetch.bind(globalThis))),
  drawCandles,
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
