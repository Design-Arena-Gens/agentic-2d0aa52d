import React, { useState, useCallback } from 'react';
import { Piece, Position, Move, GameState } from '@/types/chess';
import { getValidMoves, makeMove, isInCheck, isCheckmate, isStalemate } from '@/utils/chessLogic';
import ChessPiece from './ChessPiece';

interface ChessBoardProps {
  gameState: GameState;
  onMove: (move: Move) => void;
  selectedSquare: Position | null;
  onSquareSelect: (pos: Position | null) => void;
  validMoves: Position[];
}

const ChessBoard: React.FC<ChessBoardProps> = ({
  gameState,
  onMove,
  selectedSquare,
  onSquareSelect,
  validMoves
}) => {
  const handleSquareClick = useCallback((pos: Position) => {
    const piece = gameState.board[pos.row][pos.col];
    
    if (selectedSquare) {
      // If a piece is selected, try to move
      if (selectedSquare.row === pos.row && selectedSquare.col === pos.col) {
        // Deselect
        onSquareSelect(null);
        return;
      }
      
      // Check if this is a valid move
      const isValidMove = validMoves.some(
        move => move.row === pos.row && move.col === pos.col
      );
      
      if (isValidMove) {
        const selectedPiece = gameState.board[selectedSquare.row][selectedSquare.col];
        if (selectedPiece) {
          const move: Move = {
            from: selectedSquare,
            to: pos,
            piece: selectedPiece,
            capturedPiece: piece
          };
          onMove(move);
        }
        onSquareSelect(null);
      } else if (piece && piece.color === gameState.currentPlayer) {
        // Select a different piece
        onSquareSelect(pos);
      } else {
        // Deselect
        onSquareSelect(null);
      }
    } else if (piece && piece.color === gameState.currentPlayer) {
      // Select a piece
      onSquareSelect(pos);
    }
  }, [selectedSquare, gameState, validMoves, onMove, onSquareSelect]);

  const isSquareHighlighted = (pos: Position): boolean => {
    return selectedSquare?.row === pos.row && selectedSquare?.col === pos.col;
  };

  const isSquareValidMove = (pos: Position): boolean => {
    return validMoves.some(move => move.row === pos.row && move.col === pos.col);
  };

  const isSquareLight = (row: number, col: number): boolean => {
    return (row + col) % 2 === 0;
  };

  return (
    <div className="chess-board">
      {gameState.board.map((row, rowIndex) => (
        <div key={rowIndex} className="chess-row">
          {row.map((piece, colIndex) => {
            const pos = { row: rowIndex, col: colIndex };
            const isLight = isSquareLight(rowIndex, colIndex);
            const isHighlighted = isSquareHighlighted(pos);
            const isValidMove = isSquareValidMove(pos);
            
            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`chess-square ${isLight ? 'light' : 'dark'} ${
                  isHighlighted ? 'highlighted' : ''
                } ${isValidMove ? 'valid-move' : ''}`}
                onClick={() => handleSquareClick(pos)}
              >
                {piece && <ChessPiece piece={piece} size={40} />}
                {isValidMove && !piece && (
                  <div className="move-indicator" />
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default ChessBoard;