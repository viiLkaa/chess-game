import logo from '../../assets/bishop_black.svg'
import { Cell } from '../Cell';
import { Colors } from '../Colors';

export enum FigureNames {
    'FIGURE' = "Фигура",
    'KING' = "Король",
    'KNIGHT' = "Конь",
    'BISHOP' = "Слон",
    'PAWN' = "Пешка",
    'QUEEN' = "Королева",
    'ROOK' = "Ладья"
}

export class Figure{
    color: Colors;
    logo: typeof logo | null;
    cell: Cell;
    name: FigureNames;
    id: number;
    isFirstStep: boolean;

    constructor(color: Colors, cell: Cell){
        this.color = color;
        this.cell = cell;
        this.cell.figure = this;
        this.logo = null;
        this.name = FigureNames.FIGURE
        this.id = Math.random()
        this.isFirstStep = true;
    }

    canMove(target: Cell): boolean{
        if(target.figure?.color === this.color)
            return false;//своих есть нельзя

        if(target.figure?.name === FigureNames.KING)
            return false
        
        return true;
    }

    moveFigure(_target: Cell) {
        this.isFirstStep = false;
      }

}
