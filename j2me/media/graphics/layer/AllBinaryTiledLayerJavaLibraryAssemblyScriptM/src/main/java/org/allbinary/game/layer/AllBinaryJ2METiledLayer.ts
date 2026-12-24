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
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.game.TiledLayer
// import org.allbinary.string.CommonSeps
// import org.allbinary.logic.string.StringMaker

@global export class AllBinaryJ2METiledLayer extends AllBinaryTiledLayer {

    jclassName(): string {
        return "org.allbinary.game.layer.AllBinaryJ2METiledLayer";
    }
    tiledLayerP: TiledLayer | null = null;
    debugColor: i32 = 0;
    font2: Font | null = null;

    jfields_AllBinaryJ2METiledLayer(): void {
    
    
    this.font2 = Font.getFont(Font.FACE_SYSTEM, Font.STYLE_PLAIN, 4);
    }
    

    jinit_AllBinaryJ2METiledLayer_4(dataId: JInteger | null, tiledLayer: TiledLayer | null, mapTwoDArray: StaticArray<StaticArray<i32> | null> | null, debugColor: i32): AllBinaryJ2METiledLayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinaryTiledLayer_5(dataId, tiledLayer!.getWidth(), tiledLayer!.getHeight(), tiledLayer!.getCellWidth(), tiledLayer!.getCellHeight());
        this.jfields_AllBinaryJ2METiledLayer(); if (JThrowable.pending !== null) return this;
        this.tiledLayerP = tiledLayer;
        this.debugColor = debugColor;
        this.setCells(mapTwoDArray); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.tiledLayerP!.paint(graphics); if (JThrowable.pending !== null) return;
    }
    

    paintDebug(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        graphics!.setFont(this.font2); if (JThrowable.pending !== null) return;
        graphics!.setColor(this.debugColor); if (JThrowable.pending !== null) return;
        let x: i32 = this.tiledLayerP!.getX(); if (JThrowable.pending !== null) return;
        let y: i32 = this.tiledLayerP!.getY(); if (JThrowable.pending !== null) return;
        let firstColumn: i32 = 0;
        let firstRow: i32 = 0;
        let totalColumns: i32 = this.tiledLayerP!.getColumns(); if (JThrowable.pending !== null) return;
        let totalRows: i32 = this.tiledLayerP!.getRows(); if (JThrowable.pending !== null) return;
        let x0: i32 = x;
        let tile: i32 = 0;
        let tileHeight: i32 = this.tiledLayerP!.getCellHeight(); if (JThrowable.pending !== null) return;
        let tileWidth: i32 = this.tiledLayerP!.getCellWidth(); if (JThrowable.pending !== null) return;
        let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return;
        let stringMaker: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        for (let rowIndex: i32 = firstRow; rowIndex < totalRows; rowIndex++, y += tileHeight) {
            x = x0;
            for (let columnIndex: i32 = firstColumn; columnIndex < totalColumns; columnIndex++, x += tileWidth) {
                { const jt = this.tiledLayerP!.getCell(columnIndex, rowIndex); if (JThrowable.pending !== null) return; tile = jt; }; if (JThrowable.pending !== null) return;
                if (tile < 0) {
                    { const jt = this.tiledLayerP!.getAnimatedTile(tile); if (JThrowable.pending !== null) return; tile = jt; }; if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
                if (tile == 0) {
                    continue;
                }
                tile--;
                stringMaker!.delete_(0, stringMaker!.length()); if (JThrowable.pending !== null) return;
                graphics!.drawString(JObject.jtoString(jnp<StringMaker | null>(jnp<StringMaker | null>(jnp<StringMaker | null>(jnp<StringMaker | null>(stringMaker!.appendint(columnIndex)).append(commonSeps!.COMMA)).appendint(rowIndex)).append(commonSeps!.COLON)).appendint(tile)), x + 5, y + 10, 0); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        graphics!.setFont(font); if (JThrowable.pending !== null) return;
    }
    

    moveDXY(dx: i32, dy: i32): void {
        if (JThrowable.pending !== null) return;
        this.tiledLayerP!.move(dx, dy); if (JThrowable.pending !== null) return;
        super.moveDXY(-dx, -dy); if (JThrowable.pending !== null) return;
    }
    

    setPosition(x: i32, y: i32, z: i32): void {
        if (JThrowable.pending !== null) return;
        this.tiledLayerP!.setPosition(x, y); if (JThrowable.pending !== null) return;
        super.setPosition(-x, -y, z); if (JThrowable.pending !== null) return;
    }
    

    getTiledLayer(): TiledLayer | null {
        return this.tiledLayerP;
    }
    

    getCellWidth(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.tiledLayerP!.getCellWidth();
    }
    

    getCellHeight(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.tiledLayerP!.getCellHeight();
    }
    

    getCell(col: i32, row: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.tiledLayerP!.getCell(col, row);
    }
    

    getColumns(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.tiledLayerP!.getColumns();
    }
    

    getRows(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.tiledLayerP!.getRows();
    }
    

    setCell(col: i32, row: i32, index: i32): void {
        if (JThrowable.pending !== null) return;
        this.tiledLayerP!.setCell(col, row, index); if (JThrowable.pending !== null) return;
    }
    

    getAnimatedTile(animationTileIndex: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.tiledLayerP!.getAnimatedTile(animationTileIndex);
    }
}

