import React, { FunctionComponent, useEffect, useState } from "react";
import { Board } from "../models/Board";
import CellComponent from "./CellComponent";
import { Cell } from "../models/Cell";
import { Player } from "../models/Player";
//выпилить если не работает
import { Colors } from "../models/Colors";

interface BoardProps {
    board: Board;
    setBoard: (board: Board) => void;
    currentPlayer: Player | null;
    swapPlayer: () => void;

}

const BoardComponent: FunctionComponent<BoardProps> = ({board, setBoard, currentPlayer, swapPlayer}) => {
    const [selectedCell, setSelectedCell] = useState<Cell | null>(null);


    function click(cell: Cell){
        if (selectedCell && selectedCell != cell && selectedCell.figure?.canMove(cell)){
            selectedCell.moveFigure(cell);
            swapPlayer();
            setSelectedCell(null)
        } else {
            if(cell.figure?.color === currentPlayer?.color)
                setSelectedCell(cell);
        }
    }
    
    useEffect(() => {
        highlightCells()
    }, [selectedCell])

    //Available - для каждой фигуры dsltktv куда можно попиздовать
    function highlightCells(){
        board.highlightCells(selectedCell);//сидит в самой доске чтобы не было перерисовки интерфейса в tsx
        updateBoard()
    }

    //обновить состояние 
    function updateBoard(){
        const newBoard = board.getCopyBoard();
        setBoard(newBoard)
    }
    
    return (
        <div>
        <h2>Ходит: {currentPlayer?.color}</h2>
        <div className="board">
            {board.cells.map((row, index) =>
            <React.Fragment key={index}>
                {row.map(cell => 
                    <CellComponent
                    click={click}
                    cell={cell}
                    key = {cell.id}
                    selected = {cell.x === selectedCell?.x && cell.y === selectedCell?.y} />
                )}
                
            </React.Fragment>
            )}
        </div>
        </div>
        
    );
};


export default BoardComponent;