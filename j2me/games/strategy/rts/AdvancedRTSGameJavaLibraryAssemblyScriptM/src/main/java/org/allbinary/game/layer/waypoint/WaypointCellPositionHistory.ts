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
// package org.allbinary.game.layer.waypoint
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.graphics.CellPosition
// import org.allbinary.layer.AllBinaryLayer

@global export class WaypointCellPositionHistory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.WaypointCellPositionHistory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (WaypointCellPositionHistory.jclinitDone) return;
        const jsaved = JThrowable.take(); WaypointCellPositionHistory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        WaypointCellPositionHistory.jclinitDone = true;
        WaypointCellPositionHistory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: WaypointCellPositionHistory | null = null;
    static get SINGLETON(): WaypointCellPositionHistory | null {
        WaypointCellPositionHistory.jclinit();
        return WaypointCellPositionHistory.jv_SINGLETON;
    }
    static set SINGLETON(value: WaypointCellPositionHistory | null) {
        WaypointCellPositionHistory.jclinit();
        WaypointCellPositionHistory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        WaypointCellPositionHistory.jv_SINGLETON = new WaypointCellPositionHistory().jinit_WaypointCellPositionHistory_0();
    }
    positionList: BasicArrayList | null = null;
    layerList: BasicArrayList | null = null;

    jfields_WaypointCellPositionHistory(): void {
    this.positionList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.layerList = new BasicArrayListD().jinit_BasicArrayListD_0();
    }

    jinit_WaypointCellPositionHistory_0(): WaypointCellPositionHistory {
        super.jinit_JObject_0();
        this.jfields_WaypointCellPositionHistory();
        return this;
    }
    

    static getInstance(): WaypointCellPositionHistory | null {
        return WaypointCellPositionHistory.SINGLETON;
    }
    

    add(cellPosition: CellPosition | null, layerInterface: AllBinaryLayer | null): void {
        if (JThrowable.pending !== null) return;
        this.positionList!.add(cellPosition); if (JThrowable.pending !== null) return;
        this.layerList!.add(layerInterface); if (JThrowable.pending !== null) return;
    }
    

    addList(list: BasicArrayList | null, layerInterface: AllBinaryLayer | null): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = list!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            this.add(changetype<CellPosition | null>(list!.get(index)), layerInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    remove(cellPosition: CellPosition | null): void {
        if (JThrowable.pending !== null) return;
        let index: i32 = this.positionList!.indexOf(cellPosition); if (JThrowable.pending !== null) return;
        if (index >= 0) {
            this.positionList!.removeAt(index); if (JThrowable.pending !== null) return;
            this.layerList!.removeAt(index); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    removeLayer(layerInterface: AllBinaryLayer | null): void {
        if (JThrowable.pending !== null) return;
        let index: i32 = 0;
        while (index != -1) {
            { const jt = this.layerList!.indexOf(layerInterface); if (JThrowable.pending !== null) return; index = jt; }; if (JThrowable.pending !== null) return;
            if (index >= 0) {
                this.positionList!.removeAt(index); if (JThrowable.pending !== null) return;
                this.layerList!.removeAt(index); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    clear(): void {
        if (JThrowable.pending !== null) return;
        this.positionList!.clear(); if (JThrowable.pending !== null) return;
        this.layerList!.clear(); if (JThrowable.pending !== null) return;
    }
    

    isCellPositionWithDrop(cellPosition: CellPosition | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.positionList!.contains(cellPosition);
    }
    

    anyCellPositionWithDrop(list: BasicArrayList | null): bool {
        if (JThrowable.pending !== null) return false;
        for (let index: i32 = list!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            if (this.isCellPositionWithDrop(changetype<CellPosition | null>(list!.get(index)))) { if (JThrowable.pending !== null) return false;
                return true;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getLayerInterface(cellPosition: CellPosition | null): AllBinaryLayer | null {
        if (JThrowable.pending !== null) return null;
        let index: i32 = this.positionList!.indexOf(cellPosition); if (JThrowable.pending !== null) return null;
        if (index >= 0) {
            return changetype<AllBinaryLayer | null>(this.layerList!.get(index));
        } else {
            return AllBinaryLayer.NULL_ALLBINARY_LAYER;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

