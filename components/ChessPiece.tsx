import React from 'react';
import { Piece } from '@/types/chess';

interface ChessPieceProps {
  piece: Piece;
  size?: number;
}

const ChessPiece: React.FC<ChessPieceProps> = ({ piece, size = 50 }) => {
  const getPieceSymbol = (piece: Piece): string => {
    const symbols: Record<string, string> = {
      'white-king': '♔',
      'white-queen': '♕',
      'white-rook': '♖',
      'white-bishop': '♗',
      'white-knight': '♘',
      'white-pawn': '♙',
      'black-king': '♚',
      'black-queen': '♛',
      'black-rook': '♜',
      'black-bishop': '♝',
      'black-knight': '♞',
      'black-pawn': '♟'
    };
    
    return symbols[`${piece.color}-${piece.type}`] || '';
  };

  return (
    <div
      style={{
        fontSize: `${size}px`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        cursor: 'pointer',
        userSelect: 'none',
        filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.3))'
      }}
    >
      {getPieceSymbol(piece)}
    </div>
  );
};

export default ChessPiece;