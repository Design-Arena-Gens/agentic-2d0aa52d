import React, { useState, useCallback } from 'react';
import { GameState, Move, Position, Piece } from '@/types/chess';
import { createInitialBoard, getValidMoves, makeMove, isInCheck, isCheckmate, isStalemate } from '@/utils/chessLogic';
import ChessBoard from '@/components/ChessBoard';
import GameInfo from '@/components/GameInfo';

const ChessGame: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(() => ({
    board: createInitialBoard(),
    currentPlayer: 'white',
    moveHistory: [],
    capturedPieces: { white: [], black: [] },
    isCheck: false,
    isCheckmate: false,
    isStalemate: false
  }));

  const [selectedSquare, setSelectedSquare] = useState<Position | null>(null);
  const [validMoves, setValidMoves] = useState<Position[]>([]);

  const updateGameState = useCallback((newBoard: (Piece | null)[][], currentPlayer: 'white' | 'black') => {
    const isWhiteInCheck = isInCheck(newBoard, 'white');
    const isBlackInCheck = isInCheck(newBoard, 'black');
    const isWhiteCheckmate = isCheckmate(newBoard, 'white');
    const isBlackCheckmate = isCheckmate(newBoard, 'black');
    const isWhiteStalemate = isStalemate(newBoard, 'white');
    const isBlackStalemate = isStalemate(newBoard, 'black');

    setGameState(prev => ({
      ...prev,
      board: newBoard,
      currentPlayer,
      isCheck: currentPlayer === 'white' ? isWhiteInCheck : isBlackInCheck,
      isCheckmate: currentPlayer === 'white' ? isWhiteCheckmate : isBlackCheckmate,
      isStalemate: currentPlayer === 'white' ? isWhiteStalemate : isBlackStalemate
    }));
  }, []);

  const handleMove = useCallback((move: Move) => {
    const newBoard = makeMove(gameState.board, move);
    const nextPlayer = gameState.currentPlayer === 'white' ? 'black' : 'white';
    
    // Update captured pieces
    const newCapturedPieces = { ...gameState.capturedPieces };
    if (move.capturedPiece) {
      newCapturedPieces[move.capturedPiece.color].push(move.capturedPiece);
    }

    setGameState(prev => ({
      ...prev,
      board: newBoard,
      currentPlayer: nextPlayer,
      moveHistory: [...prev.moveHistory, move],
      capturedPieces: newCapturedPieces
    }));

    updateGameState(newBoard, nextPlayer);
    setSelectedSquare(null);
    setValidMoves([]);
  }, [gameState, updateGameState]);

  const handleSquareSelect = useCallback((pos: Position | null) => {
    setSelectedSquare(pos);
    
    if (pos) {
      const piece = gameState.board[pos.row][pos.col];
      if (piece && piece.color === gameState.currentPlayer) {
        const moves = getValidMoves(gameState.board, pos, piece);
        setValidMoves(moves);
      } else {
        setValidMoves([]);
      }
    } else {
      setValidMoves([]);
    }
  }, [gameState]);

  const handleNewGame = useCallback(() => {
    setGameState({
      board: createInitialBoard(),
      currentPlayer: 'white',
      moveHistory: [],
      capturedPieces: { white: [], black: [] },
      isCheck: false,
      isCheckmate: false,
      isStalemate: false
    });
    setSelectedSquare(null);
    setValidMoves([]);
  }, []);

  return (
    <div className="chess-game">
      <div className="game-container">
        <div className="board-container">
          <ChessBoard
            gameState={gameState}
            onMove={handleMove}
            selectedSquare={selectedSquare}
            onSquareSelect={handleSquareSelect}
            validMoves={validMoves}
          />
        </div>
        <div className="info-container">
          <GameInfo
            gameState={gameState}
            onNewGame={handleNewGame}
          />
        </div>
      </div>
    </div>
  );
};

export default ChessGame;