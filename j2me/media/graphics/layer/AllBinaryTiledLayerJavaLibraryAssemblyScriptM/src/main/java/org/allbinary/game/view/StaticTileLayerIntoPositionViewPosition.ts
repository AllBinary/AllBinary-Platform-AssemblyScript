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
    @lazy static jv_tiledLayer: Layer | null = null;
    @lazy static js_tiledLayer: bool = false;
    static get tiledLayer(): Layer | null {
        if (!StaticTileLayerIntoPositionViewPosition.js_tiledLayer) {
            StaticTileLayerIntoPositionViewPosition.js_tiledLayer = true;
            StaticTileLayerIntoPositionViewPosition.jv_tiledLayer = NullLayer.getInstance();
        }
        return StaticTileLayerIntoPositionViewPosition.jv_tiledLayer;
    }
    static set tiledLayer(value: Layer | null) {
        StaticTileLayerIntoPositionViewPosition.js_tiledLayer = true;
        StaticTileLayerIntoPositionViewPosition.jv_tiledLayer = value;
    }
    @lazy static jv_layer: AllBinaryLayer | null = null;
    @lazy static js_layer: bool = false;
    static get layer(): AllBinaryLayer | null {
        if (!StaticTileLayerIntoPositionViewPosition.js_layer) {
            StaticTileLayerIntoPositionViewPosition.js_layer = true;
            StaticTileLayerIntoPositionViewPosition.jv_layer = AllBinaryLayer.NULL_ALLBINARY_LAYER;
        }
        return StaticTileLayerIntoPositionViewPosition.jv_layer;
    }
    static set layer(value: AllBinaryLayer | null) {
        StaticTileLayerIntoPositionViewPosition.js_layer = true;
        StaticTileLayerIntoPositionViewPosition.jv_layer = value;
    }
    

    jinit_StaticTileLayerIntoPositionViewPosition_0(): StaticTileLayerIntoPositionViewPosition {
        super.jinit_ViewPosition_3(0, 0, 0);
        return this;
    }
    

    getX(): i32 {
        return super.getX() - StaticTileLayerIntoPositionViewPosition.tiledLayer!.getXP();
    }
    

    getY(): i32 {
        return super.getY() - StaticTileLayerIntoPositionViewPosition.tiledLayer!.getYP();
    }
    

    getZ(): i32 {
        return super.getZ() - StaticTileLayerIntoPositionViewPosition.tiledLayer!.getZP();
    }
    

    static setTiledLayer(tiledLayer: AllBinaryTiledLayer | null): void {
        StaticTileLayerIntoPositionViewPosition.tiledLayer = tiledLayer;
    }
}

