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
// package org.allbinary.game.input.form
// import javax.microedition.lcdui.game.SimpleTiledLayer
// import javax.microedition.lcdui.Graphics
// import org.allbinary.game.layer.RTSLayerEvent
// import org.allbinary.game.layer.building.event.BuildingEventListenerInterface
// import org.allbinary.game.layer.building.event.LocalPlayerBuildingEventHandler
// import org.allbinary.util.BasicArrayList
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.graphics.CellPosition
// import org.allbinary.layer.event.ScrollMapEvent
// import org.allbinary.layer.event.ScrollMapEventHandler
// import org.allbinary.layer.event.ScrollMapEventListenerInterface
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventStrings

@global export class VisibleCellPositionsSingleton extends JObject implements BuildingEventListenerInterface, ScrollMapEventListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.input.form.VisibleCellPositionsSingleton";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (VisibleCellPositionsSingleton.jclinitDone) return;
        VisibleCellPositionsSingleton.jclinitDone = true;
        VisibleCellPositionsSingleton.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: VisibleCellPositionsSingleton | null = null;
    static get instance(): VisibleCellPositionsSingleton | null {
        VisibleCellPositionsSingleton.jclinit();
        return VisibleCellPositionsSingleton.jv_instance;
    }
    static set instance(value: VisibleCellPositionsSingleton | null) {
        VisibleCellPositionsSingleton.jclinit();
        VisibleCellPositionsSingleton.jv_instance = value;
    }
    static jclinit_instance(): void {
        VisibleCellPositionsSingleton.jv_instance = new VisibleCellPositionsSingleton().jinit_VisibleCellPositionsSingleton_0();
    }
    stationaryVisibleCellPositions: StaticArray<StaticArray<i16> | null> | null = null;
    visibleCellPositions: StaticArray<StaticArray<i16> | null> | null = null;
    currentlyVisibleCellPositions: StaticArray<StaticArray<i16> | null> | null = null;
    ALL_VISIBLE_TILEDLAYER: SimpleTiledLayer | null = null;
    simpleTiledLayer: SimpleTiledLayer | null = null;
    paintSimpleTiledLayer: SimpleTiledLayer | null = null;
    currentIndex: i32 = 0;

    jfields_VisibleCellPositionsSingleton(): void {
    this.stationaryVisibleCellPositions = NullUtil.getInstance()!.NULL_SHORT_ARRAY_ARRAY;
    this.visibleCellPositions = NullUtil.getInstance()!.NULL_SHORT_ARRAY_ARRAY;
    this.currentlyVisibleCellPositions = NullUtil.getInstance()!.NULL_SHORT_ARRAY_ARRAY;
    this.ALL_VISIBLE_TILEDLAYER = new SimpleTiledLayer().jinit_SimpleTiledLayer_4(0, 0, 0, 0);
    this.simpleTiledLayer = this.ALL_VISIBLE_TILEDLAYER;
    this.paintSimpleTiledLayer = this.ALL_VISIBLE_TILEDLAYER;
    this.currentIndex = 0;
    }
    

    static getInstance(): VisibleCellPositionsSingleton | null {
        return VisibleCellPositionsSingleton.instance;
    }
    

    jinit_VisibleCellPositionsSingleton_0(): VisibleCellPositionsSingleton {
        super.jinit_JObject_0();
        this.jfields_VisibleCellPositionsSingleton();
        LocalPlayerBuildingEventHandler.getInstance()!.addListenerInterface(this); if (JThrowable.pending !== null) return this;
        ScrollMapEventHandler.getInstance()!.addListenerInterface(this); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    init(simpleTiledLayer: SimpleTiledLayer | null): void {
        this.paintSimpleTiledLayer = this.ALL_VISIBLE_TILEDLAYER;
        this.currentIndex = 0;
        let rows: i32 = simpleTiledLayer!.getRows(); if (JThrowable.pending !== null) return;
        let columns: i32 = simpleTiledLayer!.getColumns(); if (JThrowable.pending !== null) return;
        this.stationaryVisibleCellPositions = JArrays.new2<i16>(rows, columns);
        this.visibleCellPositions = JArrays.new2<i16>(rows, columns);
        this.currentlyVisibleCellPositions = JArrays.new2<i16>(rows, columns);
        this.setSimpleTiledLayer(simpleTiledLayer); if (JThrowable.pending !== null) return;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
        ForcedLogUtil.log(EventStrings.getInstance()!.PERFORMANCE_MESSAGE, this); if (JThrowable.pending !== null) return;
    }
    

    onBuildingEvent(event: RTSLayerEvent | null): void {
        this.paintSimpleTiledLayer = this.simpleTiledLayer;
    }
    

    onMoveEvent(scrollMapEvent: ScrollMapEvent | null): void {
        this.move(scrollMapEvent!.getDx(), scrollMapEvent!.getDy()); if (JThrowable.pending !== null) return;
    }
    

    addStationaryCellPositions(list: BasicArrayList | null): void {
        for (let index: i32 = list!.size() - 1; index >= 0; index--) {
            let cellPosition: CellPosition | null = changetype<CellPosition | null>(list!.get(index)); if (JThrowable.pending !== null) return;
            this.stationaryVisibleCellPositions![cellPosition!.getRow()]![cellPosition!.getColumn()]++; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    removeStationaryCellPositions(list: BasicArrayList | null): void {
        for (let index: i32 = list!.size() - 1; index >= 0; index--) {
            let cellPosition: CellPosition | null = changetype<CellPosition | null>(list!.get(index)); if (JThrowable.pending !== null) return;
            this.stationaryVisibleCellPositions![cellPosition!.getRow()]![cellPosition!.getColumn()]--; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    update(): void {
        if (this.currentIndex == 0) {
            let temp: StaticArray<StaticArray<i16> | null> | null = this.currentlyVisibleCellPositions;
            this.currentlyVisibleCellPositions = this.visibleCellPositions;
            this.visibleCellPositions = temp;
            for (let index: i32 = this.visibleCellPositions!.length - 1; index >= 0; index--) {
                for (let index2: i32 = this.visibleCellPositions![0]!.length - 1; index2 >= 0; index2--) {
                    this.visibleCellPositions![index]![index2] = this.stationaryVisibleCellPositions![index]![index2];
                }
            }
        }
        this.currentIndex++;
        if (this.currentIndex > 10) {
            this.currentIndex = 0;
        }
    }
    

    shouldProcess(): bool {
        if (this.currentIndex == 0) {
            return true;
        } else {
            return false;
        }
        return false;
    }
    

    addCellPositions(list: BasicArrayList | null): void {
        for (let index: i32 = list!.size() - 1; index >= 0; index--) {
            let cellPosition: CellPosition | null = changetype<CellPosition | null>(list!.get(index)); if (JThrowable.pending !== null) return;
            this.visibleCellPositions![cellPosition!.getRow()]![cellPosition!.getColumn()]++; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    isVisible(cellPosition: CellPosition | null): bool {
        if (this.visibleCellPositions![cellPosition!.getRow()]![cellPosition!.getColumn()] > 0) {
            return true;
        } else {
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    move(dx: i32, dy: i32): void {
        this.getSimpleTiledLayer()!.moveDXY(dx, dy); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        this.paintSimpleTiledLayer!.paint_2(graphics, this.currentlyVisibleCellPositions); if (JThrowable.pending !== null) return;
    }
    

    setSimpleTiledLayer(simpleTiledLayer: SimpleTiledLayer | null): void {
        this.simpleTiledLayer = simpleTiledLayer;
    }
    

    getSimpleTiledLayer(): SimpleTiledLayer | null {
        return this.simpleTiledLayer;
    }
}

