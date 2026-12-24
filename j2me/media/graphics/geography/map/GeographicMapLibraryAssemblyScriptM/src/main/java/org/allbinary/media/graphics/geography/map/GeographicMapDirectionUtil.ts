/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.media.graphics.geography.map
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.direction.Direction
// import org.allbinary.direction.DirectionFactory
// import org.allbinary.graphics.CellPosition

@global export class GeographicMapDirectionUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.GeographicMapDirectionUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GeographicMapDirectionUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); GeographicMapDirectionUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GeographicMapDirectionUtil.jclinitDone = true;
        GeographicMapDirectionUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GeographicMapDirectionUtil | null = null;
    static get instance(): GeographicMapDirectionUtil | null {
        GeographicMapDirectionUtil.jclinit();
        return GeographicMapDirectionUtil.jv_instance;
    }
    static set instance(value: GeographicMapDirectionUtil | null) {
        GeographicMapDirectionUtil.jclinit();
        GeographicMapDirectionUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        GeographicMapDirectionUtil.jv_instance = new GeographicMapDirectionUtil().jinit_GeographicMapDirectionUtil_0();
    }
    MESSAGE: string | null = null;
    ERROR: string | null = null;
    EQUAL: string | null = null;

    jfields_GeographicMapDirectionUtil(): void {
    this.MESSAGE = "Cell Position should have been cached!!!";
    this.ERROR = "Error: ";
    this.EQUAL = " == ";
    }
    

    static getInstance(): GeographicMapDirectionUtil | null {
        return GeographicMapDirectionUtil.instance;
    }
    

    jinit_GeographicMapDirectionUtil_0(): GeographicMapDirectionUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GeographicMapDirectionUtil();
        return this;
    }
    

    getDirectionFromCellPositionToAdjacentCellPosition(fromGeographicMapCellPosition: GeographicMapCellPosition | null, toGeographicMapCellPosition: GeographicMapCellPosition | null): Direction | null {
        if (JThrowable.pending !== null) return null;
        let fromColumn: i32 = fromGeographicMapCellPosition!.getColumn(); if (JThrowable.pending !== null) return null;
        let fromRow: i32 = fromGeographicMapCellPosition!.getRow(); if (JThrowable.pending !== null) return null;
        let goColumn: i32 = toGeographicMapCellPosition!.getColumn(); if (JThrowable.pending !== null) return null;
        let goRow: i32 = toGeographicMapCellPosition!.getRow(); if (JThrowable.pending !== null) return null;
        let directionFactory: DirectionFactory | null = DirectionFactory.getInstance(); if (JThrowable.pending !== null) return null;
        if (fromColumn - 1 == goColumn) {
            return directionFactory!.LEFT;
        } else if (fromColumn + 1 == goColumn) {
            return directionFactory!.RIGHT;
        } else if (fromRow - 1 == goRow) {
            return directionFactory!.UP;
        } else if (fromRow + 1 == goRow) {
            return directionFactory!.DOWN;
        } else if (fromGeographicMapCellPosition == toGeographicMapCellPosition) {
            return directionFactory!.NO_DIRECTION;
        } else if (fromRow == goRow && fromColumn == goColumn) {
            { JThrowable.raise(new JException().jinit_JException_1(this.MESSAGE)); return null; }
        } if (JThrowable.pending !== null) return null;
        return directionFactory!.NOT_BORDERED_WITH;
    }
    

    getEightDirectionFromCellPositionToAdjacentCellPosition(fromGeographicMapCellPosition: GeographicMapCellPosition | null, toGeographicMapCellPosition: GeographicMapCellPosition | null): Direction | null {
        if (JThrowable.pending !== null) return null;
        let fromColumn: i32 = fromGeographicMapCellPosition!.getColumn(); if (JThrowable.pending !== null) return null;
        let fromRow: i32 = fromGeographicMapCellPosition!.getRow(); if (JThrowable.pending !== null) return null;
        let goColumn: i32 = toGeographicMapCellPosition!.getColumn(); if (JThrowable.pending !== null) return null;
        let goRow: i32 = toGeographicMapCellPosition!.getRow(); if (JThrowable.pending !== null) return null;
        let directionFactory: DirectionFactory | null = DirectionFactory.getInstance(); if (JThrowable.pending !== null) return null;
        if (fromRow == goRow) {
            if (fromColumn - 1 == goColumn) {
                return directionFactory!.LEFT;
            } else if (fromColumn + 1 == goColumn) {
                return directionFactory!.RIGHT;
            }
        } else if (fromRow - 1 == goRow) {
            if (fromColumn == goColumn) {
                return directionFactory!.UP;
            }
            if (fromColumn - 1 == goColumn) {
                return directionFactory!.UP_LEFT;
            } else if (fromColumn + 1 == goColumn) {
                return directionFactory!.UP_RIGHT;
            }
        } else if (fromRow + 1 == goRow) {
            if (fromColumn == goColumn) {
                return directionFactory!.DOWN;
            }
            if (fromColumn - 1 == goColumn) {
                return directionFactory!.DOWN_LEFT;
            } else if (fromColumn + 1 == goColumn) {
                return directionFactory!.DOWN_RIGHT;
            }
        } else if (fromGeographicMapCellPosition == toGeographicMapCellPosition) {
            return directionFactory!.NO_DIRECTION;
        } else if (fromRow == goRow && fromColumn == goColumn) {
            { JThrowable.raise(new JException().jinit_JException_1(this.MESSAGE)); return null; }
        } if (JThrowable.pending !== null) return null;
        return directionFactory!.NOT_BORDERED_WITH;
    }
    

    getDirectionFromCellPositionToCellPosition(fromGeographicMapCellPosition: GeographicMapCellPosition | null, toGeographicMapCellPosition: GeographicMapCellPosition | null): Direction | null {
        if (JThrowable.pending !== null) return null;
        let fromColumn: i32 = fromGeographicMapCellPosition!.getColumn(); if (JThrowable.pending !== null) return null;
        let fromRow: i32 = fromGeographicMapCellPosition!.getRow(); if (JThrowable.pending !== null) return null;
        let goColumn: i32 = toGeographicMapCellPosition!.getColumn(); if (JThrowable.pending !== null) return null;
        let goRow: i32 = toGeographicMapCellPosition!.getRow(); if (JThrowable.pending !== null) return null;
        let directionFactory: DirectionFactory | null = DirectionFactory.getInstance(); if (JThrowable.pending !== null) return null;
        if (fromColumn > goColumn) {
            return directionFactory!.LEFT;
        } else if (fromColumn < goColumn) {
            return directionFactory!.RIGHT;
        } else if (fromRow > goRow) {
            return directionFactory!.UP;
        } else if (fromRow < goRow) {
            return directionFactory!.DOWN;
        }
        let stringMaker: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        let string: string | null = JObject.jtoString(jnp<StringMaker | null>(jnp<StringMaker | null>(stringMaker!.append(CellPosition.toStringCellPosition(fromGeographicMapCellPosition))).append(" == ")).append(CellPosition.toStringCellPosition(toGeographicMapCellPosition))); if (JThrowable.pending !== null) return null;
        stringMaker!.delete_(0, stringMaker!.length()); if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JException().jinit_JException_1(JObject.jtoString(jnp<StringMaker | null>(stringMaker!.append("Error: ")).append(string)))); return null; }
        return null;
    }
    

    getEightDirectionFromCellPositionToCellPosition(fromGeographicMapCellPosition: GeographicMapCellPosition | null, toGeographicMapCellPosition: GeographicMapCellPosition | null): Direction | null {
        if (JThrowable.pending !== null) return null;
        let fromColumn: i32 = fromGeographicMapCellPosition!.getColumn(); if (JThrowable.pending !== null) return null;
        let fromRow: i32 = fromGeographicMapCellPosition!.getRow(); if (JThrowable.pending !== null) return null;
        let goColumn: i32 = toGeographicMapCellPosition!.getColumn(); if (JThrowable.pending !== null) return null;
        let goRow: i32 = toGeographicMapCellPosition!.getRow(); if (JThrowable.pending !== null) return null;
        let directionFactory: DirectionFactory | null = DirectionFactory.getInstance(); if (JThrowable.pending !== null) return null;
        if (fromGeographicMapCellPosition == toGeographicMapCellPosition) {
            return directionFactory!.NO_DIRECTION;
        } else if (fromRow == goRow) {
            if (fromColumn > goColumn) {
                return directionFactory!.LEFT;
            } else if (fromColumn < goColumn) {
                return directionFactory!.RIGHT;
            }
        } else if (fromRow > goRow) {
            if (fromColumn > goColumn) {
                return directionFactory!.UP_LEFT;
            } else if (fromColumn < goColumn) {
                return directionFactory!.UP_RIGHT;
            } else if (fromColumn == goColumn) {
                return directionFactory!.UP;
            }
        } else if (fromRow < goRow) {
            if (fromColumn > goColumn) {
                return directionFactory!.DOWN_LEFT;
            } else if (fromColumn < goColumn) {
                return directionFactory!.DOWN_RIGHT;
            } else if (fromColumn == goColumn) {
                return directionFactory!.DOWN;
            }
        }
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(this.ERROR); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(CellPosition.toStringCellPosition(fromGeographicMapCellPosition)); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(this.EQUAL); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(CellPosition.toStringCellPosition(toGeographicMapCellPosition)); if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JException().jinit_JException_1(JObject.jtoString(stringBuffer))); return null; }
        return null;
    }
}

