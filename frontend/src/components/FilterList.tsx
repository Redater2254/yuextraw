import { useState } from "react";
import type { Comment } from "../types";

interface Props {
  participants: Comment[];
  setParticipants: React.Dispatch<React.SetStateAction<Comment[]>>;
  onContinue: () => void;
}

const FilterList = ({ participants, setParticipants, onContinue }: Props) => {
  const [newName, setNewName] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim()) {
      setParticipants([
        { username: newName.trim(), text: "", profilePic: "" },
        ...participants,
      ]);
      setNewName("");
    }
  };

  const handleRemove = (username: string) => {
    setParticipants(participants.filter((p) => p.username !== username));
  };

  return (
    <div>
      <h2>추첨 명단 관리</h2>
      <p style={{ color: "#666", fontSize: "0.9rem" }}>
        제외할 이름은 삭제 버튼을 누르고, 추가할 이름은 아래에 입력하세요.
      </p>

      <form
        onSubmit={handleAdd}
        style={{ display: "flex", gap: "10px", margin: "20px 0" }}
      >
        <input
          type="text"
          placeholder="추가할 사용자 아이디"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          style={{ flex: 1, margin: 0 }}
        />
        <button
          type="submit"
          className="secondary-button"
          style={{ width: "auto", padding: "0 20px", margin: 0 }}
        >
          추가
        </button>
      </form>

      <div className="comment-list">
        {participants.map((p, idx) => (
          <div key={`${p.username}-${idx}`} className="comment-item">
            <span style={{ fontWeight: 700 }}>@{p.username}</span>
            <span
              className="remove-btn"
              onClick={() => handleRemove(p.username)}
            >
              제외
            </span>
          </div>
        ))}
      </div>

      <p style={{ margin: "1rem 0" }}>
        총 <strong>{participants.length}</strong>명
      </p>

      <button
        onClick={onContinue}
        disabled={participants.length === 0}
        style={{ width: "100%", marginTop: "1rem" }}
      >
        룰렛 돌리러 가기
      </button>
    </div>
  );
};

export default FilterList;
