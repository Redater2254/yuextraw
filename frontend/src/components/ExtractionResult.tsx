import type { Comment } from "../types";
import { Download, Play } from "lucide-react";

interface Props {
  totalCount: number;
  rawTotal: number;
  comments: Comment[];
  onStartRaffle: () => void;
}

const ExtractionResult = ({
  totalCount,
  rawTotal,
  comments,
  onStartRaffle,
}: Props) => {
  const downloadCSV = () => {
    const headers = ["Username"];
    const csvContent = [
      headers.join(","),
      ...comments.map((c) => `"${c.username}"`),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `instagram_comments_${new Date().getTime()}.csv`,
    );
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const isDeduplicated = rawTotal > totalCount;

  return (
    <div>
      <h2 style={{ color: "#000000", fontSize: "2rem" }}>추출 완료! ✨</h2>

      <div
        style={{
          background: "#f8f9fa",
          border: "2px solid #000",
          borderRadius: "16px",
          padding: "20px",
          margin: "20px 0",
          textAlign: "left",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: isDeduplicated ? "12px" : "0",
          }}
        >
          <span style={{ fontWeight: 700, fontSize: "1rem" }}>고유 참여자</span>
          <span style={{ fontWeight: 900, fontSize: "1.6rem" }}>
            {totalCount.toLocaleString()}명
          </span>
        </div>

        {isDeduplicated && (
          <>
            <div
              style={{ height: "1px", background: "#e0e0e0", margin: "8px 0" }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "0.85rem", color: "#666" }}>
                수집된 전체 댓글
              </span>
              <span
                style={{ fontSize: "0.95rem", color: "#666", fontWeight: 600 }}
              >
                {rawTotal.toLocaleString()}개
              </span>
            </div>
            <p
              style={{
                fontSize: "0.78rem",
                color: "#999",
                margin: "8px 0 0",
                lineHeight: 1.5,
              }}
            >
              * 같은 아이디로 여러 댓글을 달아도 추첨은 1회만 적용됩니다.
            </p>
          </>
        )}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginTop: "10px",
        }}
      >
        <button
          onClick={onStartRaffle}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          <Play size={22} fill="white" /> 바로 추첨하기
        </button>
        <button
          className="secondary-button"
          onClick={downloadCSV}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          <Download size={20} /> 명단 다운로드 (CSV)
        </button>
      </div>
    </div>
  );
};

export default ExtractionResult;
