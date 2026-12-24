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
// import javax.microedition.lcdui.Screen
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.graphics.form.item.ABCustomItemInterface
// import org.allbinary.graphics.color.BasicColor

@global export class TileLayerItem extends ABCustomItem implements ABCustomItemInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.TileLayerItem";
    }
    tiledLayer: AllBinaryTiledLayer | null = null;

    jfields_TileLayerItem(): void {
    
    }
    

    jinit_TileLayerItem_6(label: string | null, tiledLayer: AllBinaryTiledLayer | null, layout: i32, altText: string | null, backgroundBasicColor: BasicColor | null, foregroundBasicColor: BasicColor | null): TileLayerItem {
        if (JThrowable.pending !== null) return this;
        super.jinit_ABCustomItem_3(label, backgroundBasicColor, foregroundBasicColor);
        this.jfields_TileLayerItem();
        this.tiledLayer = tiledLayer;
        return this;
    }
    

    setOwner(owner: Screen | null): void {
    }
    

    getMinimumWidth(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.tiledLayer!.getWidth();
    }
    

    getMinimumHeight(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.tiledLayer!.getHeight();
    }
    

    getMinContentHeight(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.tiledLayer!.getHeight();
    }
    

    getMinContentWidth(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.tiledLayer!.getWidth();
    }
    

    getPrefContentHeight(width: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.tiledLayer!.getHeight();
    }
    

    getPrefContentWidth(height: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.tiledLayer!.getWidth();
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        this.tiledLayer!.setPosition(x, y, this.tiledLayer!.getZP()); if (JThrowable.pending !== null) return;
        this.tiledLayer!.paint(graphics); if (JThrowable.pending !== null) return;
    }
    

    paintUnselected(graphics: Graphics | null, x: i32, y: i32): void {
    }
    

    getLabel(): string | null {
        if (JThrowable.pending !== null) return null;
        return super.getLabel();
    }
}

