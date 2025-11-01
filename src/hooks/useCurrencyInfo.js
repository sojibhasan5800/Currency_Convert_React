import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(`https://v6.exchangerate-api.com/v6/f45642b77296e0b442f56112/latest/${currency}`)
      .then((res) => res.json())
      .then((res) => {
        setData(res.conversion_rates); // Correctly set state
        console.log(res.conversion_rates); // Log fetched data
      })
      .catch((err) => console.error(err));
  }, [currency]); // Only depend on `currency`

  return data; // Return the data to component
}

export default useCurrencyInfo;
