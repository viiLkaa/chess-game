import { Cell } from "../Cell";
import { Colors } from "../Colors";
import { Figure, FigureNames } from "./Figure";
import blackLogo from '../../assets/king_black.svg'
import whiteLogo from '../../assets/king_white.svg'

export class King extends Figure{

    constructor(color: Colors, cell: Cell){
        super(color, cell);//вызов конструктора родителя(Figure)
        this.logo = color === Colors.BLACK ? blackLogo : whiteLogo;
        this.name = FigureNames.KING;

    }

    canMove(target: Cell): boolean {
        if (!super.canMove(target)) {
            return false;
        }
    
        const dx = Math.abs(this.cell.x - target.x);
        const dy = Math.abs(this.cell.y - target.y);
        //король ходит только на одну клетку
        return (dx <= 1 && dy <= 1);
    } 
}