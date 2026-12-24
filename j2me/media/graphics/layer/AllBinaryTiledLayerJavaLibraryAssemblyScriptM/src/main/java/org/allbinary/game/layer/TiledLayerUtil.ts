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

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TiledLayerUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); TiledLayerUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TiledLayerUtil.jclinitDone = true;
        TiledLayerUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TiledLayerUtil | null = null;
    static get instance(): TiledLayerUtil | null {
        TiledLayerUtil.jclinit();
        return TiledLayerUtil.jv_instance;
    }
    static set instance(value: TiledLayerUtil | null) {
        TiledLayerUtil.jclinit();
        TiledLayerUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        TiledLayerUtil.jv_instance = new TiledLayerUtil().jinit_TiledLayerUtil_0();
    }

    jinit_TiledLayerUtil_0(): TiledLayerUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): TiledLayerUtil | null {
        return TiledLayerUtil.instance;
    }
    

    keepOnBorderdMapX(terrainTiledLayer: AllBinaryTiledLayer | null, x: i32, width: i32, mapBorderBufferWidth: i32): i32 {
        if (JThrowable.pending !== null) return 0;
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
        if (JThrowable.pending !== null) return 0;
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
        if (JThrowable.pending !== null) return 0;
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
        if (JThrowable.pending !== null) return 0;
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

