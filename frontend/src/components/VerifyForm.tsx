import { useState } from "react";
import { ShieldCheck } from "lucide-react";

interface Props {
  type: "2fa" | "checkpoint";
  message: string;
  onVerify: (code: string) => void;
  onBack: () => void;
  loading: boolean;
  error: string;
}

const VerifyForm = ({ type, message, onVerify, onBack, loading, error }: Props) => {
  const [code, setCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim()) onVerify(code.trim());
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          marginBottom: "24px",
        }}
      >
        <ShieldCheck size={48} strokeWidth={1.5} color="#2ecc71" />
        <h2 style={{ margin: 0, fontSize: "1.4rem" }}>
          {type === "2fa" ? "2단계 인증" : "본인 확인"}
        </h2>
        <p
          style={{
            fontSize: "0.88rem",
            color: "#555",
            margin: 0,
            lineHeight: 1.6,
            textAlign: "center",
          }}
        >
          {message}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          inputMode="numeric"
          placeholder="인증 코드 6자리"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 8))}
          disabled={loading}
          autoComplete="one-time-code"
          style={{ textAlign: "center", fontSize: "1.5rem", letterSpacing: "0.3em" }}
          autoFocus
          required
        />

        {error && (
          <div
            style={{
              background: "#fff2f2",
              border: "1.5px solid #ffb3b3",
              borderRadius: "10px",
              padding: "10px 14px",
              marginTop: "4px",
              fontSize: "0.85rem",
              color: "#c0392b",
            }}
          >
            ⚠️ {error}
          </div>
        )}

        <button type="submit" disabled={loading || code.length < 4} style={{ marginTop: "12px" }}>
          {loading ? "확인 중..." : "인증하기"}
        </button>
      </form>

      <button
        type="button"
        className="secondary-button"
        onClick={onBack}
        style={{ marginTop: "10px", fontSize: "0.9rem" }}
      >
        ← 로그인으로 돌아가기
      </button>
    </div>
  );
};

export default VerifyForm;
