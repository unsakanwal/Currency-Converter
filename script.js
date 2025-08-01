const amountEl = document.getElementById('amount');
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const resultEl = document.getElementById('result');
const swapBtn = document.getElementById('swap-btn');
const apiBase = 'https://api.exchangerate-api.com/v4/latest/';

let allCurrencies = {};

async function populateCurrencyDropdowns() 
{
  try {
    // fetch USD rates to get all currencies
    const res = await fetch(apiBase + 'USD');
    const data = await res.json();
    allCurrencies = data.rates;

    fromCurrency.innerHTML = '';
    toCurrency.innerHTML = '';
    
    Object.keys(allCurrencies).forEach(code => 
    {
      const text = `${code}`;
      const option1 = document.createElement('option');
      option1.value = code;
      option1.textContent = text;
      const option2 = option1.cloneNode(true);
      fromCurrency.appendChild(option1);
      toCurrency.appendChild(option2);
    });
    
    // Set default values
    fromCurrency.value = 'USD';
    toCurrency.value = 'PKR';
    
    convertCurrency();
  } 
  catch (error) 
  {
    resultEl.textContent = 'Error fetching currency list';
    console.error('Error fetching currency list:', error);
  }
}

async function convertCurrency() 
{
  const amount = parseFloat(amountEl.value);
  if (isNaN(amount) || amount <= 0) 
  {
    resultEl.textContent = 'Please enter a valid amount';
    return;
  }
  const from = fromCurrency.value;
  const to = toCurrency.value;

  try 
  {
    const res = await fetch(apiBase + from);
    const data = await res.json();
    
    if (!data.rates || !data.rates[to]) 
    {
      resultEl.textContent = 'Conversion not available';
      return;
    }
    
    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);
    resultEl.textContent = `${amount} ${from} = ${converted} ${to}`;
  } 
  catch (error) 
  {
    resultEl.textContent = 'Error fetching exchange rates';
    console.error('Error fetching exchange rates:', error);
  }
}

swapBtn.addEventListener('click', () => 
{
  const temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;
  convertCurrency();
});

amountEl.addEventListener('input', convertCurrency);
fromCurrency.addEventListener('change', convertCurrency);
toCurrency.addEventListener('change', convertCurrency);

populateCurrencyDropdowns();