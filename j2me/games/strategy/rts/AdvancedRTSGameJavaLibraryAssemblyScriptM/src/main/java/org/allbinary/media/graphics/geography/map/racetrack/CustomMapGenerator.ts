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
// package org.allbinary.media.graphics.geography.map.racetrack
// import org.allbinary.game.layer.AdvancedRTSGameLayer
// import org.allbinary.game.layer.waypoint.WaypointLayer
// import org.allbinary.graphics.CellPosition
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.media.graphics.geography.map.BasicGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellTypeFactory
// import org.allbinary.media.graphics.geography.map.drop.DropCellPositionHistory

@global export class CustomMapGenerator extends CustomMapGeneratorBase {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.CustomMapGenerator";
    }
    customMapArray: StaticArray<StaticArray<i32> | null> | null = null;
    raceTrackGeographicMap: RaceTrackGeographicMap | null = null;
    geographicMapCellTypeFactory: GeographicMapCellTypeFactory | null = null;
    dropCellPositionHistory: DropCellPositionHistory | null = null;

    jfields_CustomMapGenerator(): void {
    
    
    
    this.dropCellPositionHistory = DropCellPositionHistory.getInstance();
    }
    

    jinit_CustomMapGenerator_1(raceTrackGeographicMap: RaceTrackGeographicMap | null): CustomMapGenerator {
        super.jinit_CustomMapGeneratorBase_0();
        this.jfields_CustomMapGenerator();
        this.raceTrackGeographicMap = raceTrackGeographicMap;
        this.geographicMapCellTypeFactory = this.raceTrackGeographicMap!.getGeographicMapCellTypeFactory(); if (JThrowable.pending !== null) return this;
        let mapArray: StaticArray<StaticArray<i32> | null> | null = raceTrackGeographicMap!.getRaceTrackData()!.getMapArray(); if (JThrowable.pending !== null) return this;
        let size2: i32 = mapArray![0]!.length;
        this.customMapArray = JArrays.new2<i32>(mapArray!.length, size2);
        if (mapArray!.length != this.customMapArray!.length || mapArray![0]!.length != this.customMapArray![0]!.length) {
            { JThrowable.raise(new JException().jinit_JException_1("Array Incorrect")); return this; }
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    copyMapIntoCustomMap(): void {
        let mapArray: StaticArray<StaticArray<i32> | null> | null = this.raceTrackGeographicMap!.getRaceTrackData()!.getMapArray(); if (JThrowable.pending !== null) return;
        let startIndex2: i32 = mapArray![0]!.length - 1;
        for (let index: i32 = mapArray!.length - 1; index >= 0; index--) {
            for (let index2: i32 = startIndex2; index2 >= 0; index2--) {
                this.customMapArray![index]![index2] = this.getCustomType(index2, index, mapArray![index]![index2]); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getCustomType(column: i32, row: i32, currentType: i32): i32 {
        let emptyType: i32 = this.geographicMapCellTypeFactory!.getEmptyType(); if (JThrowable.pending !== null) return 0;
        let geographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = this.raceTrackGeographicMap!.getGeographicMapCellPositionFactory(); if (JThrowable.pending !== null) return 0;
        let cellPosition: CellPosition | null = geographicMapCellPositionFactory!.getAt(column, row); if (JThrowable.pending !== null) return 0;
        if (this.dropCellPositionHistory!.isCellPositionWithDrop(cellPosition)) {
            let layer: AllBinaryLayer | null = this.dropCellPositionHistory!.getLayerInterface(cellPosition); if (JThrowable.pending !== null) return 0;
            if (layer == AllBinaryLayer.NULL_ALLBINARY_LAYER) {
                return emptyType;
            }
            let rtsLayer: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(layer);
            if (!(rtsLayer!.getType() == WaypointLayer.getStaticType())) {
                return emptyType;
            } if (JThrowable.pending !== null) return 0;
        } if (JThrowable.pending !== null) return 0;
        return currentType;
    }
    

    getCustomMapArray(): StaticArray<StaticArray<i32> | null> | null {
        return this.customMapArray;
    }
}

