import { useState } from "react";
import "./App.css";
import type { Comment, Step } from "./types";
import LinkInput from "./components/LinkInput";
import ExtractionResult from "./components/ExtractionResult";
import FilterList from "./components/FilterList";
import Roulette from "./components/Roulette";
import WinnerDisplay from "./components/WinnerDisplay";

const BACKEND_URL = "http://localhost:5000";

function App() {
  const [step, setStep] = useState<Step>("INPUT");
  const [comments, setComments] = useState<Comment[]>([]);
  const [participants, setParticipants] = useState<Comment[]>([]);
  const [winner, setWinner] = useState<Comment | null>(null);
  const [error, setError] = useState("");
  const [rawTotal, setRawTotal] = useState(0);
  const [currentCount, setCurrentCount] = useState(0);

  // 댓글 추출 (SSE 방식)
  const handleExtract = async (inputUrl: string) => {
    setStep("EXTRACTING");
    setError("");
    setCurrentCount(0);

    const eventSource = new EventSource(
      `${BACKEND_URL}/api/extract/stream?url=${encodeURIComponent(inputUrl)}`
    );

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "progress") {
        setCurrentCount(data.count);
      } else if (data.type === "done") {
        setComments(data.data);
        setParticipants(data.data);
        setRawTotal(data.total);
        setStep("OPTIONS");
        eventSource.close();
      } else if (data.type === "error") {
        setError(data.message);
        setStep("INPUT");
        eventSource.close();
      }
    };

    eventSource.onerror = () => {
      setError("서버와의 연결이 끊어졌거나 오류가 발생했습니다.");
      setStep("INPUT");
      eventSource.close();
    };
  };

  return (
    <div className="container">
      <h1>yuextraw</h1>

      {step === "INPUT" && (
        <LinkInput onExtract={handleExtract} error={error} />
      )}

      {step === "EXTRACTING" && (
        <div className="loading">
          <div className="spinner" />
          <p className="loading-text">댓글을 수집하는 중입니다...</p>
          <div style={{ margin: '20px auto', width: '100%', maxWidth: '300px', textAlign: 'center' }}>
            <p style={{ fontWeight: 'bold', color: '#e1306c', fontSize: '1.4rem', margin: '0 auto' }}>
              현재 {currentCount}명 수집됨
            </p>
          </div>
          <p style={{ fontSize: "0.85rem", color: "#666" }}>
            페이지가 자동으로 스크롤되며 닉네임을 수집합니다. 잠시만 기다려주세요.
          </p>
        </div>
      )}

      {step === "OPTIONS" && (
        <ExtractionResult
          totalCount={comments.length}
          rawTotal={rawTotal}
          comments={comments}
          onStartRaffle={() => setStep("FILTER")}
        />
      )}

      {step === "FILTER" && (
        <FilterList
          participants={participants}
          setParticipants={setParticipants}
          onContinue={() => setStep("RAFFLE")}
        />
      )}

      {step === "RAFFLE" && (
        <Roulette
          participants={participants}
          onFinish={(w) => {
            setWinner(w);
            setStep("RESULT");
          }}
        />
      )}

      {step === "RESULT" && winner && (
        <WinnerDisplay
          winner={winner}
          onRetry={() => setStep("FILTER")}
          onNew={() => {
            setStep("INPUT");
            setComments([]);
            setParticipants([]);
            setRawTotal(0);
          }}
        />
      )}
    </div>
  );
}

export default App;
