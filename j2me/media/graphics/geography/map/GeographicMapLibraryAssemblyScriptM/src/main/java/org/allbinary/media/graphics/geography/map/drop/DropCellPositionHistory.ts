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
// package org.allbinary.media.graphics.geography.map.drop
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.graphics.CellPosition
// import org.allbinary.graphics.CellPositionFactory
// import org.allbinary.layer.AllBinaryLayer

@global export class DropCellPositionHistory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.drop.DropCellPositionHistory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DropCellPositionHistory.jclinitDone) return;
        const jsaved = JThrowable.take(); DropCellPositionHistory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DropCellPositionHistory.jclinitDone = true;
        DropCellPositionHistory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: DropCellPositionHistory | null = null;
    static get SINGLETON(): DropCellPositionHistory | null {
        DropCellPositionHistory.jclinit();
        return DropCellPositionHistory.jv_SINGLETON;
    }
    static set SINGLETON(value: DropCellPositionHistory | null) {
        DropCellPositionHistory.jclinit();
        DropCellPositionHistory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        DropCellPositionHistory.jv_SINGLETON = new DropCellPositionHistory().jinit_DropCellPositionHistory_0();
    }
    cellPositionFactory: CellPositionFactory | null = null;
    positionList: BasicArrayList | null = null;
    layerList: BasicArrayList | null = null;

    jfields_DropCellPositionHistory(): void {
    this.cellPositionFactory = CellPositionFactory.getInstance();
    this.positionList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.layerList = new BasicArrayListD().jinit_BasicArrayListD_0();
    }

    jinit_DropCellPositionHistory_0(): DropCellPositionHistory {
        super.jinit_JObject_0();
        this.jfields_DropCellPositionHistory();
        return this;
    }
    

    static getInstance(): DropCellPositionHistory | null {
        return DropCellPositionHistory.SINGLETON;
    }
    

    add(cellPosition: CellPosition | null, layerInterface: AllBinaryLayer | null): void {
        if (JThrowable.pending !== null) return;
        this.positionList!.add(cellPosition); if (JThrowable.pending !== null) return;
        this.layerList!.add(layerInterface); if (JThrowable.pending !== null) return;
    }
    

    addAll(list: BasicArrayList | null, layerInterface: AllBinaryLayer | null): void {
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
    

    removeAll(layerInterface: AllBinaryLayer | null): void {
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
    

    getCellPositionWithDrop(list: BasicArrayList | null): CellPosition | null {
        if (JThrowable.pending !== null) return null;
        let cellPosition: CellPosition | null = null;
        for (let index: i32 = list!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            { const jt = changetype<CellPosition | null>(list!.get(index)); if (JThrowable.pending !== null) return null; cellPosition = jt; }; if (JThrowable.pending !== null) return null;
            if (this.isCellPositionWithDrop(cellPosition)) { if (JThrowable.pending !== null) return null;
                return cellPosition;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return this.cellPositionFactory!.NONE;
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

