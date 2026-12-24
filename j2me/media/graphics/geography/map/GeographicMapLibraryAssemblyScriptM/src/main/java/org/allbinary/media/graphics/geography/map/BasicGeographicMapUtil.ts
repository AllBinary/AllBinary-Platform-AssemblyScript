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
// import org.allbinary.layer.Layer
// import org.allbinary.logic.communication.log.LogUtil

@global export class BasicGeographicMapUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.BasicGeographicMapUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicGeographicMapUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); BasicGeographicMapUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BasicGeographicMapUtil.jclinitDone = true;
        BasicGeographicMapUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: BasicGeographicMapUtil | null = null;
    static get instance(): BasicGeographicMapUtil | null {
        BasicGeographicMapUtil.jclinit();
        return BasicGeographicMapUtil.jv_instance;
    }
    static set instance(value: BasicGeographicMapUtil | null) {
        BasicGeographicMapUtil.jclinit();
        BasicGeographicMapUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        BasicGeographicMapUtil.jv_instance = new BasicGeographicMapUtil().jinit_BasicGeographicMapUtil_0();
    }
    logUtil: LogUtil | null = null;

    jfields_BasicGeographicMapUtil(): void {
    this.logUtil = LogUtil.getInstance();
    }

    jinit_BasicGeographicMapUtil_0(): BasicGeographicMapUtil {
        super.jinit_JObject_0();
        this.jfields_BasicGeographicMapUtil();
        return this;
    }
    

    static getInstance(): BasicGeographicMapUtil | null {
        return BasicGeographicMapUtil.instance;
    }
    

    getBorderingRow(direction: i32, oldGeographicMapCellPosition: GeographicMapCellPosition | null): i32 {
        if (JThrowable.pending !== null) return 0;
        let LOCATION_CHANGE: i32 = 1;
        switch (direction) {
            case 0:
                return oldGeographicMapCellPosition!.getRow();
            case 1:
                return oldGeographicMapCellPosition!.getRow();
            case 2:
                return oldGeographicMapCellPosition!.getRow() + LOCATION_CHANGE;
            case 3:
                return oldGeographicMapCellPosition!.getRow() - LOCATION_CHANGE;
            default:
                { JThrowable.raise(new JException().jinit_JException_1("Only Four Directions")); return 0; }
        } if (JThrowable.pending !== null) return 0;
        return 0;
    }
    

    getBorderingColumn(direction: i32, oldGeographicMapCellPosition: GeographicMapCellPosition | null): i32 {
        if (JThrowable.pending !== null) return 0;
        let LOCATION_CHANGE: i32 = 1;
        switch (direction) {
            case 0:
                return oldGeographicMapCellPosition!.getColumn() - LOCATION_CHANGE;
            case 1:
                return oldGeographicMapCellPosition!.getColumn() + LOCATION_CHANGE;
            case 2:
                return oldGeographicMapCellPosition!.getColumn();
            case 3:
                return oldGeographicMapCellPosition!.getColumn();
            default:
                { JThrowable.raise(new JException().jinit_JException_1("Only Four Directions")); return 0; }
        } if (JThrowable.pending !== null) return 0;
        return 0;
    }
    

    isSameCellPosition(fromGeographicMapCellPosition: GeographicMapCellPosition | null, toGeographicMapCellPosition: GeographicMapCellPosition | null): bool {
        if (JThrowable.pending !== null) return false;
        let fromColumn: i32 = fromGeographicMapCellPosition!.getColumn(); if (JThrowable.pending !== null) return false;
        let fromRow: i32 = fromGeographicMapCellPosition!.getRow(); if (JThrowable.pending !== null) return false;
        let goColumn: i32 = toGeographicMapCellPosition!.getColumn(); if (JThrowable.pending !== null) return false;
        let goRow: i32 = toGeographicMapCellPosition!.getRow(); if (JThrowable.pending !== null) return false;
        if (fromColumn == goColumn && fromRow == goRow) {
            return true;
        } else {
            return false;
        }
        return false;
    }
    

    createAllBinaryTiledLayerArray(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null): StaticArray<Layer | null> | null {
        if (JThrowable.pending !== null) return null;
        let tiledLayerArray: StaticArray<Layer | null> | null = new StaticArray<Layer | null>(geographicMapInterfaceArray!.length);
        return this.getAllBinaryTiledLayerArray(geographicMapInterfaceArray, tiledLayerArray, 0);
    }
    

    getAllBinaryTiledLayerArray(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, tiledLayerArray: StaticArray<Layer | null> | null, startIndex: i32): StaticArray<Layer | null> | null {
        if (JThrowable.pending !== null) return null;
        let geographicMapInterface: BasicGeographicMap | null = null;
        let size: i32 = geographicMapInterfaceArray!.length;
        let count: i32 = 0;
        for (let index: i32 = size + startIndex; --index >= startIndex; ) {
            geographicMapInterface = JArrays.get(geographicMapInterfaceArray, index); if (JThrowable.pending !== null) return null;
            JArrays.put(tiledLayerArray, count++, geographicMapInterface!.getAllBinaryTiledLayer()); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return tiledLayerArray;
    }
    

    move(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, dx: i32, dy: i32): void {
        if (JThrowable.pending !== null) return;
        let geographicMapInterface: BasicGeographicMap | null = null;
        let size: i32 = geographicMapInterfaceArray!.length;
        for (let index: i32 = size; --index >= 0; ) {
            geographicMapInterface = JArrays.get(geographicMapInterfaceArray, index); if (JThrowable.pending !== null) return;
            jnp<AllBinaryTiledLayer | null>(geographicMapInterface!.getAllBinaryTiledLayer()).moveDXY(dx, dy); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setPosition(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        let geographicMapInterface: BasicGeographicMap | null = null;
        let size: i32 = geographicMapInterfaceArray!.length;
        for (let index: i32 = size; --index >= 0; ) {
            geographicMapInterface = JArrays.get(geographicMapInterfaceArray, index); if (JThrowable.pending !== null) return;
            jnp<AllBinaryTiledLayer | null>(geographicMapInterface!.getAllBinaryTiledLayer()).setPosition(x, y, jnp<AllBinaryTiledLayer | null>(geographicMapInterface!.getAllBinaryTiledLayer()).getZP()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

