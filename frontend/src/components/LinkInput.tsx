import { useState } from 'react';
import { Camera } from 'lucide-react';

interface Props {
  onExtract: (url: string) => void;
  error: string;
}

const LinkInput = ({ onExtract, error }: Props) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onExtract(url);
    }
  };

  return (
    <form className="input-group" onSubmit={handleSubmit}>
      <div style={{ marginBottom: '1rem', color: '#666' }}>
        <Camera size={48} style={{ color: '#e1306c' }} />
        <p>인스타그램 게시물 또는 릴스 링크를 입력하세요.</p>
      </div>
      <input
        type="text"
        placeholder="https://www.instagram.com/p/..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
      />
      {error && <p style={{ color: 'red', fontSize: '0.9rem' }}>{error}</p>}
      <button type="submit">댓글 추출하기</button>
    </form>
  );
};

export default LinkInput;
