import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem("flashcards");
    return saved
      ? JSON.parse(saved)
      : [
          { question: "What is HTML?", answer: "Markup language for web pages" },
          { question: "What is CSS?", answer: "Used to style web pages" }
        ];
  });

  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    localStorage.setItem("flashcards", JSON.stringify(cards));
  }, [cards]);

  const current = cards[index];

  const nextCard = () => {
    setShowAnswer(false);
    setIndex((index + 1) % cards.length);
  };

  const prevCard = () => {
    setShowAnswer(false);
    setIndex((index - 1 + cards.length) % cards.length);
  };

  const saveCard = () => {
    if (!question || !answer) return alert("Please fill both fields");
    const updated = [...cards];
    updated[index] = { question, answer };
    setCards(updated);
    setQuestion("");
    setAnswer("");
  };

  const deleteCard = () => {
    if (cards.length === 1) return alert("At least one card required");
    setCards(cards.filter((_, i) => i !== index));
    setIndex(0);
    setShowAnswer(false);
  };

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      <div className="card-box">
        <div className="top-bar">
          <h1>Flashcard Quiz</h1>
          <button className="mode" onClick={() => setDark(!dark)}>
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        <div className={`flashcard ${showAnswer ? "flip" : ""}`}>
          <div className="front">{current.question}</div>
          <div className="back">{current.answer}</div>
        </div>

        <button className="primary" onClick={() => setShowAnswer(!showAnswer)}>
          Flip Card
        </button>

        <div className="nav">
          <button onClick={prevCard}>◀ Previous</button>
          <button onClick={nextCard}>Next ▶</button>
        </div>

        <div className="editor">
          <input
            placeholder="Question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <input
            placeholder="Answer"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />

          <div className="actions">
            <button className="save" onClick={saveCard}>Save</button>
            <button className="delete" onClick={deleteCard}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}
