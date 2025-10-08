import React from 'react';
import { GameState, Piece } from '@/types/chess';

interface GameInfoProps {
  gameState: GameState;
  onNewGame: () => void;
}

const GameInfo: React.FC<GameInfoProps> = ({ gameState, onNewGame }) => {
  const getGameStatus = (): string => {
    if (gameState.isCheckmate) {
      return `Checkmate! ${gameState.currentPlayer === 'white' ? 'Black' : 'White'} wins!`;
    }
    if (gameState.isStalemate) {
      return 'Stalemate! Game is a draw.';
    }
    if (gameState.isCheck) {
      return `${gameState.currentPlayer === 'white' ? 'White' : 'Black'} is in check!`;
    }
    return `${gameState.currentPlayer === 'white' ? 'White' : 'Black'}'s turn`;
  };

  const getCapturedPieces = (color: 'white' | 'black'): Piece[] => {
    return gameState.capturedPieces[color];
  };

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
    <div className="game-info">
      <div className="game-status">
        <h2>{getGameStatus()}</h2>
      </div>
      
      <div className="captured-pieces">
        <div className="captured-white">
          <h3>Captured White Pieces</h3>
          <div className="pieces-list">
            {getCapturedPieces('white').map((piece, index) => (
              <span key={index} className="captured-piece">
                {getPieceSymbol(piece)}
              </span>
            ))}
          </div>
        </div>
        
        <div className="captured-black">
          <h3>Captured Black Pieces</h3>
          <div className="pieces-list">
            {getCapturedPieces('black').map((piece, index) => (
              <span key={index} className="captured-piece">
                {getPieceSymbol(piece)}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="game-controls">
        <button onClick={onNewGame} className="new-game-btn">
          New Game
        </button>
      </div>
    </div>
  );
};

export default GameInfo;