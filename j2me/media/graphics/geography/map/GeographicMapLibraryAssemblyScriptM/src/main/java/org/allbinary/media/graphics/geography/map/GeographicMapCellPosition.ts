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
// import org.allbinary.graphics.CellPosition
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.PointFactory

@global export class GeographicMapCellPosition extends CellPosition {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.GeographicMapCellPosition";
    }
    point: GPoint | null = null;
    midPoint: GPoint | null = null;

    jfields_GeographicMapCellPosition(): void {
    
    
    }
    

    jinit_GeographicMapCellPosition_6(column: i32, row: i32, columns: i32, rows: i32, width: i32, height: i32): GeographicMapCellPosition {
        if (JThrowable.pending !== null) return this;
        super.jinit_CellPosition_4(column, row, columns, rows);
        this.jfields_GeographicMapCellPosition();
        let x: i32 = this.getColumn() * width; if (JThrowable.pending !== null) return this;
        let y: i32 = this.getRow() * height; if (JThrowable.pending !== null) return this;
        let pointFactory: PointFactory | null = PointFactory.getInstance(); if (JThrowable.pending !== null) return this;
        { const jt = pointFactory!.createXY(x, y); if (JThrowable.pending !== null) return this; this.point = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = pointFactory!.createXY(x + (width >> 1), y + (height >> 1)); if (JThrowable.pending !== null) return this; this.midPoint = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getPoint(): GPoint | null {
        return this.point;
    }
    

    getMidPoint(): GPoint | null {
        return this.midPoint;
    }
    

    setMidPoint(midPoint: GPoint | null): void {
        if (JThrowable.pending !== null) return;
        this.midPoint = midPoint;
    }
}

