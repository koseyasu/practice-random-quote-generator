async function fetchRandomQuote() {
  const BASE_URL = "https://b13o.github.io/tech-quotes-api";
  const id = Math.floor(Math.random() * 100) + 1;
  const response = await fetch(`${BASE_URL}/api/quotes/${id}`);
  return response.json();
}

export default fetchRandomQuote;