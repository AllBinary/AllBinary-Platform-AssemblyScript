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
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.layer.Layer
// import org.allbinary.layer.NullLayer
// import org.allbinary.view.ViewPosition

@global export class StaticTileLayerIntoPositionViewPosition extends ViewPosition {

    jclassName(): string {
        return "org.allbinary.game.view.StaticTileLayerIntoPositionViewPosition";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (StaticTileLayerIntoPositionViewPosition.jclinitDone) return;
        const jsaved = JThrowable.take(); StaticTileLayerIntoPositionViewPosition.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        StaticTileLayerIntoPositionViewPosition.jclinitDone = true;
        StaticTileLayerIntoPositionViewPosition.jclinit_tiledLayer(); if (JThrowable.pending !== null) return;
        StaticTileLayerIntoPositionViewPosition.jclinit_layer(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_tiledLayer: Layer | null = null;
    static get tiledLayer(): Layer | null {
        StaticTileLayerIntoPositionViewPosition.jclinit();
        return StaticTileLayerIntoPositionViewPosition.jv_tiledLayer;
    }
    static set tiledLayer(value: Layer | null) {
        StaticTileLayerIntoPositionViewPosition.jclinit();
        StaticTileLayerIntoPositionViewPosition.jv_tiledLayer = value;
    }
    static jclinit_tiledLayer(): void {
        StaticTileLayerIntoPositionViewPosition.jv_tiledLayer = NullLayer.getInstance();
    }
    @lazy static jv_layer: AllBinaryLayer | null = null;
    static get layer(): AllBinaryLayer | null {
        StaticTileLayerIntoPositionViewPosition.jclinit();
        return StaticTileLayerIntoPositionViewPosition.jv_layer;
    }
    static set layer(value: AllBinaryLayer | null) {
        StaticTileLayerIntoPositionViewPosition.jclinit();
        StaticTileLayerIntoPositionViewPosition.jv_layer = value;
    }
    static jclinit_layer(): void {
        StaticTileLayerIntoPositionViewPosition.jv_layer = AllBinaryLayer.NULL_ALLBINARY_LAYER;
    }
    

    jinit_StaticTileLayerIntoPositionViewPosition_0(): StaticTileLayerIntoPositionViewPosition {
        if (JThrowable.pending !== null) return this;
        super.jinit_ViewPosition_3(0, 0, 0);
        return this;
    }
    

    getX(): i32 {
        if (JThrowable.pending !== null) return 0;
        return super.getX() - StaticTileLayerIntoPositionViewPosition.tiledLayer!.getXP();
    }
    

    getY(): i32 {
        if (JThrowable.pending !== null) return 0;
        return super.getY() - StaticTileLayerIntoPositionViewPosition.tiledLayer!.getYP();
    }
    

    getZ(): i32 {
        if (JThrowable.pending !== null) return 0;
        return super.getZ() - StaticTileLayerIntoPositionViewPosition.tiledLayer!.getZP();
    }
    

    static setTiledLayer(tiledLayer: AllBinaryTiledLayer | null): void {
        if (JThrowable.pending !== null) return;
        StaticTileLayerIntoPositionViewPosition.tiledLayer = tiledLayer;
    }
}

