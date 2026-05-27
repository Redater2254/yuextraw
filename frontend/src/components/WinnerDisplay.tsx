import type { Comment } from '../types';
import { ExternalLink, RefreshCw, PlusCircle } from 'lucide-react';

interface Props {
  winner: Comment;
  onRetry: () => void;
  onNew: () => void;
}

const WinnerDisplay = ({ winner, onRetry, onNew }: Props) => {
  return (
    <div className="winner-card">
      <h2 style={{ color: '#e1306c', fontSize: '2rem' }}>축하합니다! 🎉</h2>
      
      <div style={{ 
        margin: '2rem 0', 
        padding: '2rem', 
        border: '3px solid #e1306c', 
        borderRadius: '20px',
        background: '#fff5f8'
      }}>
        <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0' }}>@{winner.username}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <a 
          href={`https://instagram.com/${winner.username}`} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ textDecoration: 'none' }}
        >
          <button style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <ExternalLink size={20} /> 인스타그램 방문하기
          </button>
        </a>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="secondary-button" onClick={onRetry} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <RefreshCw size={18} /> 다시 뽑기
          </button>
          <button className="secondary-button" onClick={onNew} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <PlusCircle size={18} /> 새로 시작
          </button>
        </div>
      </div>
    </div>
  );
};

export default WinnerDisplay;
