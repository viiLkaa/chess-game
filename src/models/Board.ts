import {Cell} from "./Cell";
import { Colors } from "./Colors";
import { Bishop } from "./figure/Bishop";
import { Figure } from "./figure/Figure";
import { King } from "./figure/King";
import { Knignt } from "./figure/Knight";
import { Pawn } from "./figure/Pawn";
import { Queen } from "./figure/Queen";
import { Rook } from "./figure/Rook";

export class Board {
    cells: Cell[][] = []

    lostBlackFigures: Figure[] = []
    lostWhiteFigures: Figure[] = []


    public initCells(){
        for(let i = 0; i < 8; i++){
            const row: Cell[]=[]
            for (let j = 0; j < 8; j++){
                if ((i + j) % 2 != 0){
                    row.push(new Cell(this, j, i, Colors.BLACK, null)) //черни
                } else {
                    row.push(new Cell(this, j, i, Colors.WHITE, null)) //бели
                }
            }
            this.cells.push(row);
        }
    
    }

    public getCell(x: number, y:number){
        return this.cells[y][x]
    }

    private addPawns(){
        for(let i = 0; i < 8; i++){
            new Pawn(Colors.BLACK, this.getCell(i, 1))
            new Pawn(Colors.WHITE, this.getCell(i, 6))
        }

    }

    private addKings(){
            new King(Colors.BLACK, this.getCell(4, 0))
            new King(Colors.WHITE, this.getCell(4, 7))
    }

    private addBishops(){
            new Bishop(Colors.BLACK, this.getCell(2, 0))
            new Bishop(Colors.BLACK, this.getCell(5, 0))
            new Bishop(Colors.WHITE, this.getCell(2, 7))
            new Bishop(Colors.WHITE, this.getCell(5, 7))
    }

    private addKnights(){
        new Knignt(Colors.BLACK, this.getCell(1, 0))
        new Knignt(Colors.BLACK, this.getCell(6, 0))
        new Knignt(Colors.WHITE, this.getCell(1, 7))
        new Knignt(Colors.WHITE, this.getCell(6, 7))
        
    }

    private addRooks(){
        new Rook(Colors.BLACK, this.getCell(0, 0))
        new Rook(Colors.BLACK, this.getCell(7, 0))
        new Rook(Colors.WHITE, this.getCell(0, 7))
        new Rook(Colors.WHITE, this.getCell(7, 7))

    }

    private addQueens(){
        new Queen(Colors.BLACK, this.getCell(3, 0))
        new Queen(Colors.WHITE, this.getCell(3, 7))

    }    

    //дюп фигур на доску
    public addFigures(){
        //new Queen(Colors.BLACK, this.getCell(3,2))
        this.addPawns()
        this.addBishops()
        this.addKings()
        this.addKnights()
        this.addRooks()
        this.addQueens()

    }

    public getCopyBoard(): Board {
        const newBoard = new Board();
        newBoard.cells = this.cells;
        newBoard.lostBlackFigures = this.lostBlackFigures;
        newBoard.lostWhiteFigures = this.lostWhiteFigures;

        return newBoard;
    }


    public highlightCells(selectedCell: Cell | null){
        for (let druchka = 0; druchka < this.cells.length ; druchka++){
            const row = this.cells[druchka];
            for(let suchka = 0; suchka < row.length; suchka++){
                const target = row[suchka];
                target.available = !!selectedCell?.figure?.canMove(target)
            }
        }
    }




}