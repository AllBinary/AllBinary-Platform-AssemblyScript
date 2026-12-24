/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.layer.Layer
// import org.allbinary.media.graphics.geography.map.BasicGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionFactoryInterface
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType

@global export class NullRaceTrackGeographicMap extends JObject implements RaceTrackGeographicMapInterface {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.NullRaceTrackGeographicMap";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullRaceTrackGeographicMap.jclinitDone) return;
        const jsaved = JThrowable.take(); NullRaceTrackGeographicMap.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullRaceTrackGeographicMap.jclinitDone = true;
        NullRaceTrackGeographicMap.jclinit_NULL_RACE_TRACK_GEOGRAPHIC_MAP(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_RACE_TRACK_GEOGRAPHIC_MAP: NullRaceTrackGeographicMap | null = null;
    static get NULL_RACE_TRACK_GEOGRAPHIC_MAP(): NullRaceTrackGeographicMap | null {
        NullRaceTrackGeographicMap.jclinit();
        return NullRaceTrackGeographicMap.jv_NULL_RACE_TRACK_GEOGRAPHIC_MAP;
    }
    static set NULL_RACE_TRACK_GEOGRAPHIC_MAP(value: NullRaceTrackGeographicMap | null) {
        NullRaceTrackGeographicMap.jclinit();
        NullRaceTrackGeographicMap.jv_NULL_RACE_TRACK_GEOGRAPHIC_MAP = value;
    }
    static jclinit_NULL_RACE_TRACK_GEOGRAPHIC_MAP(): void {
        NullRaceTrackGeographicMap.jv_NULL_RACE_TRACK_GEOGRAPHIC_MAP = new NullRaceTrackGeographicMap().jinit_NullRaceTrackGeographicMap_0();
    }

    jinit_NullRaceTrackGeographicMap_0(): NullRaceTrackGeographicMap {
        super.jinit_JObject_0();
        return this;
    }
    

    getId(): JInteger | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    reset(): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getAllBinaryTiledLayer(): AllBinaryTiledLayer | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getCellPositionsAt(layer: Layer | null, currentCellPositionArray: StaticArray<StaticArray<GeographicMapCellPosition | null> | null> | null, cellPositionArray: StaticArray<StaticArray<GeographicMapCellPosition | null> | null> | null): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    getCellPositionAtXY(x: i32, y: i32): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getCellPositionAtXYNoThrow(x: i32, y: i32): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getCellTypeFromMapCellTypeInt(cellTypeId: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getCellTypeAtXY(x: i32, y: i32): GeographicMapCellType | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getCellTypeAt(geographicMapCellPosition: GeographicMapCellPosition | null): GeographicMapCellType | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getGeographicMapCellPositionFactory(): BasicGeographicMapCellPositionFactory | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getGeographicMapCellPositionFactoryInterface(): GeographicMapCellPositionFactoryInterface | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getForegroundBasicColor(): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getBackgroundBasicColor(): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getRaceTrackInfo(): RaceTrackInfo | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    setRaceTrackInfo(aRaceTrackInfo: RaceTrackInfo | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getRaceTrackData(): RaceTrackData | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    setRaceTrackData(raceTrackData: RaceTrackData | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
}

