import { useState } from "react";
import { Camera, Eye, EyeOff } from "lucide-react";

interface Props {
  onLogin: (username: string, password: string) => void;
  loading: boolean;
  error: string;
}

const LoginForm = ({ onLogin, loading, error }: Props) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      onLogin(username.trim(), password);
    }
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
        <Camera size={48} strokeWidth={1.5} />
        <h2 style={{ margin: 0, fontSize: "1.4rem" }}>인스타그램 로그인</h2>
        <p style={{ fontSize: "0.85rem", color: "#666", margin: 0 }}>
          댓글 추출을 위해 인스타그램 계정으로 로그인하세요.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="아이디 (username)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={loading}
          autoComplete="username"
          required
        />

        <div style={{ position: "relative" }}>
          <input
            type={showPw ? "text" : "password"}
            placeholder="비밀번호"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            autoComplete="current-password"
            style={{
              paddingRight: "48px",
              width: "100%",
              boxSizing: "border-box",
            }}
            required
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "none",
              border: "none",
              padding: "4px",
              margin: 0,
              width: "auto",
              cursor: "pointer",
              color: "#666",
              display: "flex",
              alignItems: "center",
            }}
            tabIndex={-1}
          >
            {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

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
              textAlign: "left",
              lineHeight: 1.5,
            }}
          >
            ⚠️ {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !username.trim() || !password.trim()}
          style={{ marginTop: "12px" }}
        >
          {loading ? "로그인 중..." : "로그인"}
        </button>
      </form>

      <p
        style={{
          fontSize: "0.75rem",
          color: "#bbb",
          marginTop: "16px",
          lineHeight: 1.6,
        }}
      >
        🔒 입력한 정보는 이 기기의 로컬 서버에서만 사용됩니다.
        <br />
        로그인 후 세션이 저장되어 다음엔 자동으로 연결됩니다.
      </p>
    </div>
  );
};

export default LoginForm;
