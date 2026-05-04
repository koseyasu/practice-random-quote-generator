import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import QuoteCard from "./components/QuoteCard";
import fetchRandomQuote from "./features/api";

function App() {
  const [quote, setQuote] = useState(null);

  useEffect(() => {
    let active = true;
    fetchRandomQuote().then((quote) => {
      if(active) {
        setQuote(quote);
      }
    });

    return(() => {
      active = false;
    });
  },[]); 


  return (
    <div className="bg-gray-100 min-h-screen pt-16 pb-8 space-y-8">
      <Hero setQuote={setQuote}/>
      <QuoteCard quote={quote}/>
      <Footer />
    </div>
  );
}

export default App
