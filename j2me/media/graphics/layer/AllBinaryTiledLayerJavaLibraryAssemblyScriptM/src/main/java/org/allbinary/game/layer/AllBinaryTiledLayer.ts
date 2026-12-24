/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer
// import javax.microedition.lcdui.Graphics
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.graphics.paint.PaintableInterface
// import org.allbinary.layer.Layer
// import org.allbinary.layer.NamedInterface
// import org.allbinary.string.CommonStrings

@global export class AllBinaryTiledLayer extends Layer implements NamedInterface, PaintableInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.AllBinaryTiledLayer";
    }
    cellWidth: i32 = 0;
    cellHeight: i32 = 0;
    halfWidth: i32 = 0;
    halfHeight: i32 = 0;
    halfCellWidth: i32 = 0;
    halfCellHeight: i32 = 0;
    dataId: JInteger | null = null;

    jfields_AllBinaryTiledLayer(): void {
    
    
    
    
    
    
    
    }
    

    jinit_AllBinaryTiledLayer_5(dataId: JInteger | null, width: i32, height: i32, cellWidth: i32, cellHeight: i32): AllBinaryTiledLayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_Layer_2(0, 0);
        this.jfields_AllBinaryTiledLayer();
        this.dataId = dataId;
        this.setLayerWidth(width); if (JThrowable.pending !== null) return this;
        this.setLayerHeight(height); if (JThrowable.pending !== null) return this;
        super.setPosition(0, 0, 0); if (JThrowable.pending !== null) return this;
        this.cellWidth = cellWidth;
        this.cellHeight = cellHeight;
        { const jt = (this.getWidth() >> 1); if (JThrowable.pending !== null) return this; this.halfWidth = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = (this.getHeight() >> 1); if (JThrowable.pending !== null) return this; this.halfHeight = jt; }; if (JThrowable.pending !== null) return this;
        this.halfCellWidth = (cellWidth >> 1);
        this.halfCellHeight = (cellHeight >> 1);
        return this;
    }
    

    setCells(mapTwoDArray: StaticArray<StaticArray<i32> | null> | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append("Start: r: "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(mapTwoDArray!.length); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" c: "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(JArrays.lenp(JArrays.get(mapTwoDArray, 0))); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" rows: "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(this.getRows()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" columns: "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(this.getColumns()); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "setCells"); if (JThrowable.pending !== null) return;
        let rows: i32 = this.getRows(); if (JThrowable.pending !== null) return;
        let columns: i32 = this.getColumns(); if (JThrowable.pending !== null) return;
        for (let col: i32 = 0; col < columns; col++) {
            for (let row: i32 = 0; row < rows; row++) {
                this.setCell(col, row, JArrays.get(JArrays.get(mapTwoDArray, row), col)); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    updateCells(mapTwoDArray: StaticArray<StaticArray<i32> | null> | null, fromTileId: i32, toTileId: i32): void {
        if (JThrowable.pending !== null) return;
        let rows: i32 = this.getRows(); if (JThrowable.pending !== null) return;
        let columns: i32 = this.getColumns(); if (JThrowable.pending !== null) return;
        for (let col: i32 = 0; col < columns; col++) {
            for (let row: i32 = 0; row < rows; row++) {
                if (fromTileId == JArrays.get(JArrays.get(mapTwoDArray, row), col)) { if (JThrowable.pending !== null) return;
                    JArrays.put(JArrays.get(mapTwoDArray, row), col, toTileId); if (JThrowable.pending !== null) return;
                    this.setCell(col, row, JArrays.get(JArrays.get(mapTwoDArray, row), col)); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp(JObject.jclassOf(this)).getName();
    }
    

    paint(graphics: Graphics | null): void {
    }
    

    paintThreed(graphics: Graphics | null): void {
    }
    

    getX2(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.x + this.getWidth();
    }
    

    getY2(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.y + this.getHeight();
    }
    

    getZ2(): i32 {
        if (JThrowable.pending !== null) return 0;
        return (<i32>((this.z + this.getDepth())));
    }
    

    getCellWidth(): i32 {
        return this.cellWidth;
    }
    

    getCellHeight(): i32 {
        return this.cellHeight;
    }
    

    getCell(col: i32, row: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return -1;
    }
    

    getColumns(): i32 {
        if (JThrowable.pending !== null) return 0;
        return -1;
    }
    

    getRows(): i32 {
        if (JThrowable.pending !== null) return 0;
        return -1;
    }
    

    setCell(col: i32, row: i32, tileIndex: i32): void {
    }
    

    getHalfWidth(): i32 {
        return this.halfWidth;
    }
    

    getHalfHeight(): i32 {
        return this.halfHeight;
    }
    

    getDataId(): JInteger | null {
        return this.dataId;
    }
    

    getHalfCellWidth(): i32 {
        return this.halfCellWidth;
    }
    

    getHalfCellHeight(): i32 {
        return this.halfCellHeight;
    }
    

    isOnTileLayer(column: i32, row: i32): bool {
        if (JThrowable.pending !== null) return false;
        if (this.getColumns() > column && this.getRows() > row && row >= 0 && column >= 0) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getAnimatedTile(animationTileIndex: i32): i32 {
        return animationTileIndex;
    }
}

