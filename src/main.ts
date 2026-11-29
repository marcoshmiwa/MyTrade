import { createChart } from "lightweight-charts";
import { FetchCandles } from "./candles/FetchCandles";
import { HttpGet } from "./candles/HttpGet";
import { createPriceChart } from "./chart/createPriceChart";
import { DrawCandles } from "./chart/DrawCandles";
import { ReadApiKey } from "./settings/ReadApiKey";
import { SaveApiKey } from "./settings/SaveApiKey";
import { ShowChart } from "./ShowChart";
import { SubmitApiKey } from "./SubmitApiKey";
import { ShowMessage } from "./ui/ShowMessage";
import { ToggleKeyForm } from "./ui/ToggleKeyForm";

const keyForm = document.getElementById("key-form") as HTMLFormElement;
const priceChart = createPriceChart(createChart, document.getElementById("chart")!);

const showChart = new ShowChart(
  new ReadApiKey(localStorage),
  new FetchCandles(new HttpGet(fetch.bind(globalThis))),
  new DrawCandles(priceChart.candleSeries),
  new ToggleKeyForm(keyForm),
  new ShowMessage(document.getElementById("message")!),
);

const submitApiKey = new SubmitApiKey(new SaveApiKey(localStorage), showChart);

keyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitApiKey.execute((document.getElementById("api-key") as HTMLInputElement).value);
});

showChart.execute();
