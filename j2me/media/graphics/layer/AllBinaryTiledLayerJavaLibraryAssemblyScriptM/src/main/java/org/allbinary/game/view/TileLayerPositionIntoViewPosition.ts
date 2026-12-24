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
// package org.allbinary.game.view
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.layer.Layer
// import org.allbinary.layer.NullLayer
// import org.allbinary.view.ViewPosition

@global export class TileLayerPositionIntoViewPosition extends ViewPosition {

    jclassName(): string {
        return "org.allbinary.game.view.TileLayerPositionIntoViewPosition";
    }
    tiledLayer: Layer | null = null;

    jfields_TileLayerPositionIntoViewPosition(): void {
    this.tiledLayer = NullLayer.getInstance();
    }
    

    jinit_TileLayerPositionIntoViewPosition_0(): TileLayerPositionIntoViewPosition {
        if (JThrowable.pending !== null) return this;
        super.jinit_ViewPosition_3(0, 0, 0);
        this.jfields_TileLayerPositionIntoViewPosition();
        return this;
    }
    

    getX(): i32 {
        if (JThrowable.pending !== null) return 0;
        return super.getX() - this.tiledLayer!.getXP();
    }
    

    getY(): i32 {
        if (JThrowable.pending !== null) return 0;
        return super.getY() - this.tiledLayer!.getYP();
    }
    

    getZ(): i32 {
        if (JThrowable.pending !== null) return 0;
        return super.getZ() - this.tiledLayer!.getZP();
    }
    

    setTiledLayer(tiledLayer: AllBinaryTiledLayer | null): void {
        if (JThrowable.pending !== null) return;
        this.tiledLayer = tiledLayer;
    }
}

