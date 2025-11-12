import { Cell } from "../Cell";
import { Colors } from "../Colors";
import { Figure, FigureNames } from "./Figure";
import blackLogo from '../../assets/pawn_black.svg'
import whiteLogo from '../../assets/pawn_white.svg'

export class Pawn extends Figure{

    isFirstStep: boolean = true;

    constructor(color: Colors, cell: Cell){
        super(color, cell);//вызов конструктора родителя(Figure)
        this.logo = color === Colors.BLACK ? blackLogo : whiteLogo;
        this.name = FigureNames.PAWN;

    }

    // а теперь пиздец

    canMove(target: Cell): boolean {
        if(!super.canMove(target))
            return false;

        const direction = this.cell.figure?.color === Colors.BLACK ? 1 : -1
        const firstStepDirection = this.cell.figure?.color === Colors.BLACK ? 2 : -2


        if (
            (target.y === this.cell.y + direction || this.isFirstStep
                &&
                (target.y === this.cell.y + firstStepDirection)  //пешка делает только 1 шаг (2 первый раз)
                &&
                (firstStepDirection > 1
                    ? this.cell.board.getCell(target.x, target.y - 1).isEmpty()
                    : this.cell.board.getCell(target.x, target.y + 1).isEmpty()
                )
            ) 
            && target.x === this.cell.x //пешка ходит только по полосе X
            && this.cell.board.getCell(target.x, target.y).isEmpty()) { //пешка ходит только на пустую ячейку
        return true;
        }

        //атака по диагонали
        if(target.y === this.cell.y + direction
            && (target.x === this.cell.x + 1 || target.x === this.cell.x - 1)
            && this.cell.isEnemy(target)) {
                return true;
            }
        
        return false;

        
    }

}