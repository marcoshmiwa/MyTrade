import { createChart } from "lightweight-charts";
import { FetchCandles } from "./candles/FetchCandles";
import { HttpGet } from "./candles/HttpGet";
import { createPriceChart } from "./chart/createPriceChart";
import { DrawCandles } from "./chart/DrawCandles";
import { ReadApiKey } from "./settings/ReadApiKey";
import { ShowChart } from "./ShowChart";
import { ToggleKeyForm } from "./ui/ToggleKeyForm";

const keyForm = document.getElementById("key-form") as HTMLFormElement;
const priceChart = createPriceChart(createChart, document.getElementById("chart")!);

const showChart = new ShowChart(
  new ReadApiKey(localStorage),
  new FetchCandles(new HttpGet(fetch.bind(globalThis))),
  new DrawCandles(priceChart.candleSeries),
  new ToggleKeyForm(keyForm),
);

showChart.execute();
