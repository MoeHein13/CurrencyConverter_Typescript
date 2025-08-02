const formConvert = document.getElementById(
  "converter-form"
) as HTMLFormElement;

const inputAmount = document.getElementById("amount") as HTMLInputElement;
const fromCurrency = document.getElementById(
  "from-currency"
) as HTMLSelectElement;
const toCurrency = document.getElementById("to-currency") as HTMLSelectElement;
const resultMoney = document.getElementById("result") as HTMLDivElement;

window.addEventListener("load", () => {
  const loadData = async () => {
    try {
      const response = await fetch(
        "https://api.exchangerate-api.com/v4/latest/USD"
      );
      const data = await response.json();
      console.log(data);
      console.log(data.rates);

      const options = (selecter: HTMLSelectElement) =>
        Object.keys(data.rates).forEach((currency: string) => {
          const option = document.createElement("option");
          option.value = currency;
          option.textContent = currency;
          selecter.appendChild(option);
        });
      options(fromCurrency);
      options(toCurrency);
    } catch (error: unknown) {
      console.error(
        error instanceof Error ? error.message : "Error in fetching data"
      );
    }
  };
  loadData();
});

formConvert.addEventListener("submit", (e) => {
  e.preventDefault();

  const loadCurrency = async () => {
    try {
      const amountValue = parseFloat(inputAmount.value);
      console.log(typeof amountValue);
      const fromValue = fromCurrency.value;
      const toValue = toCurrency.value;

      const response = await fetch(
        `https://api.exchangerate-api.com/v4/latest/${fromValue}`
      );

      const data = await response.json();
      const convertValue = data.rates[toValue];
      console.log(convertValue);

      const exchangeResult = (convertValue * amountValue).toFixed(2);

      resultMoney.innerHTML = `${amountValue} ${fromValue} : ${exchangeResult} ${toValue}`;
    } catch (error) {
      console.log(
        error instanceof Error ? error.message : "Error in fetching Data"
      );
    }
  };

  loadCurrency();
});
