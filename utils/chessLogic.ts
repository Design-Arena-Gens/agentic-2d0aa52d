import { Piece, Position, Move, GameState, PieceType, Color } from '@/types/chess';

export const createInitialBoard = (): (Piece | null)[][] => {
  const board: (Piece | null)[][] = Array(8).fill(null).map(() => Array(8).fill(null));
  
  // Place pawns
  for (let col = 0; col < 8; col++) {
    board[1][col] = { type: 'pawn', color: 'black' };
    board[6][col] = { type: 'pawn', color: 'white' };
  }
  
  // Place other pieces
  const pieceOrder: PieceType[] = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'];
  
  for (let col = 0; col < 8; col++) {
    board[0][col] = { type: pieceOrder[col], color: 'black' };
    board[7][col] = { type: pieceOrder[col], color: 'white' };
  }
  
  return board;
};

export const isValidPosition = (pos: Position): boolean => {
  return pos.row >= 0 && pos.row < 8 && pos.col >= 0 && pos.col < 8;
};

export const getPieceAt = (board: (Piece | null)[][], pos: Position): Piece | null => {
  if (!isValidPosition(pos)) return null;
  return board[pos.row][pos.col];
};

export const isSquareEmpty = (board: (Piece | null)[][], pos: Position): boolean => {
  return getPieceAt(board, pos) === null;
};

export const isEnemyPiece = (piece: Piece, targetPiece: Piece | null): boolean => {
  return targetPiece !== null && targetPiece.color !== piece.color;
};

export const isOwnPiece = (piece: Piece, targetPiece: Piece | null): boolean => {
  return targetPiece !== null && targetPiece.color === piece.color;
};

export const getPawnMoves = (board: (Piece | null)[][], pos: Position, piece: Piece): Position[] => {
  const moves: Position[] = [];
  const direction = piece.color === 'white' ? -1 : 1;
  const startRow = piece.color === 'white' ? 6 : 1;
  
  // Forward move
  const forward1 = { row: pos.row + direction, col: pos.col };
  if (isValidPosition(forward1) && isSquareEmpty(board, forward1)) {
    moves.push(forward1);
    
    // Double move from starting position
    if (pos.row === startRow) {
      const forward2 = { row: pos.row + 2 * direction, col: pos.col };
      if (isValidPosition(forward2) && isSquareEmpty(board, forward2)) {
        moves.push(forward2);
      }
    }
  }
  
  // Diagonal captures
  const leftDiag = { row: pos.row + direction, col: pos.col - 1 };
  const rightDiag = { row: pos.row + direction, col: pos.col + 1 };
  
  [leftDiag, rightDiag].forEach(diag => {
    if (isValidPosition(diag)) {
      const targetPiece = getPieceAt(board, diag);
      if (isEnemyPiece(piece, targetPiece)) {
        moves.push(diag);
      }
    }
  });
  
  return moves;
};

export const getRookMoves = (board: (Piece | null)[][], pos: Position, piece: Piece): Position[] => {
  const moves: Position[] = [];
  const directions = [
    { row: -1, col: 0 }, { row: 1, col: 0 },
    { row: 0, col: -1 }, { row: 0, col: 1 }
  ];
  
  directions.forEach(dir => {
    for (let i = 1; i < 8; i++) {
      const newPos = { row: pos.row + dir.row * i, col: pos.col + dir.col * i };
      if (!isValidPosition(newPos)) break;
      
      const targetPiece = getPieceAt(board, newPos);
      if (targetPiece === null) {
        moves.push(newPos);
      } else if (isEnemyPiece(piece, targetPiece)) {
        moves.push(newPos);
        break;
      } else {
        break;
      }
    }
  });
  
  return moves;
};

export const getBishopMoves = (board: (Piece | null)[][], pos: Position, piece: Piece): Position[] => {
  const moves: Position[] = [];
  const directions = [
    { row: -1, col: -1 }, { row: -1, col: 1 },
    { row: 1, col: -1 }, { row: 1, col: 1 }
  ];
  
  directions.forEach(dir => {
    for (let i = 1; i < 8; i++) {
      const newPos = { row: pos.row + dir.row * i, col: pos.col + dir.col * i };
      if (!isValidPosition(newPos)) break;
      
      const targetPiece = getPieceAt(board, newPos);
      if (targetPiece === null) {
        moves.push(newPos);
      } else if (isEnemyPiece(piece, targetPiece)) {
        moves.push(newPos);
        break;
      } else {
        break;
      }
    }
  });
  
  return moves;
};

export const getKnightMoves = (board: (Piece | null)[][], pos: Position, piece: Piece): Position[] => {
  const moves: Position[] = [];
  const knightMoves = [
    { row: -2, col: -1 }, { row: -2, col: 1 },
    { row: -1, col: -2 }, { row: -1, col: 2 },
    { row: 1, col: -2 }, { row: 1, col: 2 },
    { row: 2, col: -1 }, { row: 2, col: 1 }
  ];
  
  knightMoves.forEach(move => {
    const newPos = { row: pos.row + move.row, col: pos.col + move.col };
    if (isValidPosition(newPos)) {
      const targetPiece = getPieceAt(board, newPos);
      if (targetPiece === null || isEnemyPiece(piece, targetPiece)) {
        moves.push(newPos);
      }
    }
  });
  
  return moves;
};

export const getQueenMoves = (board: (Piece | null)[][], pos: Position, piece: Piece): Position[] => {
  return [...getRookMoves(board, pos, piece), ...getBishopMoves(board, pos, piece)];
};

export const getKingMoves = (board: (Piece | null)[][], pos: Position, piece: Piece): Position[] => {
  const moves: Position[] = [];
  const directions = [
    { row: -1, col: -1 }, { row: -1, col: 0 }, { row: -1, col: 1 },
    { row: 0, col: -1 }, { row: 0, col: 1 },
    { row: 1, col: -1 }, { row: 1, col: 0 }, { row: 1, col: 1 }
  ];
  
  directions.forEach(dir => {
    const newPos = { row: pos.row + dir.row, col: pos.col + dir.col };
    if (isValidPosition(newPos)) {
      const targetPiece = getPieceAt(board, newPos);
      if (targetPiece === null || isEnemyPiece(piece, targetPiece)) {
        moves.push(newPos);
      }
    }
  });
  
  return moves;
};

export const getValidMoves = (board: (Piece | null)[][], pos: Position, piece: Piece): Position[] => {
  switch (piece.type) {
    case 'pawn': return getPawnMoves(board, pos, piece);
    case 'rook': return getRookMoves(board, pos, piece);
    case 'knight': return getKnightMoves(board, pos, piece);
    case 'bishop': return getBishopMoves(board, pos, piece);
    case 'queen': return getQueenMoves(board, pos, piece);
    case 'king': return getKingMoves(board, pos, piece);
    default: return [];
  }
};

export const isInCheck = (board: (Piece | null)[][], kingColor: Color): boolean => {
  const kingPos = findKing(board, kingColor);
  if (!kingPos) return false;
  
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.color !== kingColor) {
        const moves = getValidMoves(board, { row, col }, piece);
        if (moves.some(move => move.row === kingPos.row && move.col === kingPos.col)) {
          return true;
        }
      }
    }
  }
  
  return false;
};

export const findKing = (board: (Piece | null)[][], color: Color): Position | null => {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.type === 'king' && piece.color === color) {
        return { row, col };
      }
    }
  }
  return null;
};

export const makeMove = (board: (Piece | null)[][], move: Move): (Piece | null)[][] => {
  const newBoard = board.map(row => [...row]);
  const { from, to, piece, capturedPiece } = move;
  
  newBoard[to.row][to.col] = piece;
  newBoard[from.row][from.col] = null;
  
  return newBoard;
};

export const isCheckmate = (board: (Piece | null)[][], color: Color): boolean => {
  if (!isInCheck(board, color)) return false;
  
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.color === color) {
        const moves = getValidMoves(board, { row, col }, piece);
        for (const move of moves) {
          const newBoard = makeMove(board, { from: { row, col }, to: move, piece });
          if (!isInCheck(newBoard, color)) {
            return false;
          }
        }
      }
    }
  }
  
  return true;
};

export const isStalemate = (board: (Piece | null)[][], color: Color): boolean => {
  if (isInCheck(board, color)) return false;
  
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.color === color) {
        const moves = getValidMoves(board, { row, col }, piece);
        for (const move of moves) {
          const newBoard = makeMove(board, { from: { row, col }, to: move, piece });
          if (!isInCheck(newBoard, color)) {
            return false;
          }
        }
      }
    }
  }
  
  return true;
};