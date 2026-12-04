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

@global export class TiledLayerUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.TiledLayerUtil";
    }
    @lazy static jv_instance: TiledLayerUtil | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): TiledLayerUtil | null {
        if (!TiledLayerUtil.js_instance) {
            TiledLayerUtil.js_instance = true;
            TiledLayerUtil.jv_instance = new TiledLayerUtil().jinit_TiledLayerUtil_0();
        }
        return TiledLayerUtil.jv_instance;
    }
    static set instance(value: TiledLayerUtil | null) {
        TiledLayerUtil.js_instance = true;
        TiledLayerUtil.jv_instance = value;
    }

    jinit_TiledLayerUtil_0(): TiledLayerUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): TiledLayerUtil | null {
        return TiledLayerUtil.instance;
    }
    

    keepOnBorderdMapX(terrainTiledLayer: AllBinaryTiledLayer | null, x: i32, width: i32, mapBorderBufferWidth: i32): i32 {
        let newX: i32 = x;
        let maxRight: i32 = terrainTiledLayer!.getWidth() - width - mapBorderBufferWidth; if (JThrowable.pending !== null) return 0;
        if (x + width > maxRight) {
            newX = maxRight;
        }
        if (x < mapBorderBufferWidth) {
            newX = mapBorderBufferWidth;
        }
        return newX;
    }
    

    keepOnBorderdMapY(terrainTiledLayer: AllBinaryTiledLayer | null, y: i32, height: i32, mapBorderBufferHeight: i32): i32 {
        let newY: i32 = y;
        let maxBottom: i32 = terrainTiledLayer!.getHeight() - height - mapBorderBufferHeight; if (JThrowable.pending !== null) return 0;
        if (y + height > maxBottom) {
            newY = maxBottom;
        }
        if (y < mapBorderBufferHeight) {
            newY = mapBorderBufferHeight;
        }
        return newY;
    }
    

    keepOnMapX(terrainTiledLayer: AllBinaryTiledLayer | null, x: i32, width: i32): i32 {
        let newX: i32 = x;
        let maxRight: i32 = terrainTiledLayer!.getWidth() - width; if (JThrowable.pending !== null) return 0;
        if (x >= maxRight) {
            newX = maxRight;
        }
        if (x < 0) {
            newX = 0;
        }
        return newX;
    }
    

    keepOnMapY(terrainTiledLayer: AllBinaryTiledLayer | null, y: i32, height: i32): i32 {
        let newY: i32 = y;
        let maxBottom: i32 = terrainTiledLayer!.getHeight() - height; if (JThrowable.pending !== null) return 0;
        if (y >= maxBottom) {
            newY = maxBottom;
        }
        if (y < 0) {
            newY = 0;
        }
        return newY;
    }
}

