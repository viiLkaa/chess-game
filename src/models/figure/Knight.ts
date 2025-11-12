import { Cell } from "../Cell";
import { Colors } from "../Colors";
import { Figure, FigureNames } from "./Figure";
import blackLogo from '../../assets/knight_black.svg'
import whiteLogo from '../../assets/knight_white.svg'

export class Knignt extends Figure{

    constructor(color: Colors, cell: Cell){
        super(color, cell);//вызов конструктора родителя(Figure)
        this.logo = color === Colors.BLACK ? blackLogo : whiteLogo;
        this.name = FigureNames.KNIGHT;

    }

    canMove(target: Cell): boolean {
        if(!super.canMove(target))
            return false;

        const dx = Math.abs(this.cell.x - target.x);
        const dy = Math.abs(this.cell.y - target.y);

        //разница между начальными и конечными координатами коня разнятся на 1/2 для каждой из координат
        return(dx === 1 && dy === 2) || (dx === 2 && dy === 1);
        
    }
}