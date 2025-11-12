//import { Board } from "./Board";
import { Board } from "./Board";
import { Colors } from "./Colors";
import { Figure } from "./figure/Figure";

export class Cell{
    readonly x: number;
    readonly y: number;
    readonly color: Colors;
    figure: Figure | null;
    board: Board;
    available: boolean;// можешь/не можешь ходить
    id: number; // для реакт ключей ВООБЩЕ ХУЙ ЗНАЕТ ЧЕ ТАКОЕ ЭТО


    constructor(board: Board, x: number, y: number, color: Colors, figure: Figure | null){
        this.x = x;
        this.y = y;
        this.board = board;
        this.color = color;
        this.figure = figure;
        this.available = false;
        this.id = Math.random();
    }


    isEmpty(){
        return this.figure === null;
    }

    isEnemy(target: Cell){
        if (target.figure) {
            return this.figure?.color !== target.figure.color;
        }
        return false;
    }

    //три метода проверяют доступность движения до жертвы (в трех направлениях)
    isEmptyVertical(target: Cell): boolean{
        if(this.x !== target.x){
            return false; //ячейки должны быть в одном столбце 
        }

        const min = Math.min(this.y, target.y);
        const max = Math.max(this.y, target.y);
        for(let y = min + 1; y < max; y++) {
            if(!this.board.getCell(this.x, y).isEmpty()) {
                return false
            }
        }
        return true;
    }

    isEmptyHorizontal(target: Cell): boolean{
        if(this.y !== target.y){
            return false; 
        }

        const min = Math.min(this.x, target.x);
        const max = Math.max(this.x, target.x);

        for(let x = min + 1; x<max; x++){
            if(!this.board.getCell(x, this.y).isEmpty()) {
                return false
            }
        }
        return true;
    }


    //это вообще какой-то пиздец
    isEmptyDiagonal(target: Cell): boolean{

        //чек на вообще диагональ или нет
        const absX = Math.abs(target.x - this.x);
        const absY = Math.abs(target.y - this.y);

        if(absY !== absX)
            return false;

        //узнаем направление движения
        const directionY = this.y < target.y ? 1 : -1
        const directionX = this.x < target.x ? 1 : -1

        for (let i = 1; i < absY; i++) {
            if(!this.board.getCell(this.x + directionX*i, this.y + directionY*i).isEmpty())
                return false;
        }

        return true;
    }


    // придется менять фигуру и для самой ячейки
    setFigure(figure: Figure){
        this.figure = figure;
        this.figure.cell = this;
    }

    addLostFigure(figure: Figure){
        figure.color === Colors.BLACK
        ? this.board.lostBlackFigures.push(figure)
        : this.board.lostWhiteFigures.push(figure)

    }

    //логика двидения фигуры
    moveFigure(target: Cell){
        if(this.figure && this.figure?.canMove(target)){
            this.figure.moveFigure(target)
            if(target.figure){
                this.addLostFigure(target.figure);
            }
            target.setFigure(this.figure);
            this.figure = null;
        }
    }

}