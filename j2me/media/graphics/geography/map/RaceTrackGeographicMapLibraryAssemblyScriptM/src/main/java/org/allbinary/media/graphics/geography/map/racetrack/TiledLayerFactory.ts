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
// package org.allbinary.media.graphics.geography.map.racetrack
// import javax.microedition.lcdui.game.TiledLayer

@global export class TiledLayerFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.TiledLayerFactory";
    }

    jinit_TiledLayerFactory_0(): TiledLayerFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance1(raceTrackData: RaceTrackData | null): TiledLayer | null {
        if (JThrowable.pending !== null) return null;
        let mapArray: StaticArray<StaticArray<i32> | null> | null = raceTrackData!.getMapArray(); if (JThrowable.pending !== null) return null;
        return new TiledLayer().jinit_TiledLayer_5(JArrays.lenp(JArrays.get(mapArray, 0)), mapArray!.length, raceTrackData!.getTileSetImage(), raceTrackData!.getCellWidth(), raceTrackData!.getCellHeight());
    }
    

    getMiniInstance(raceTrackData: RaceTrackData | null): TiledLayer | null {
        if (JThrowable.pending !== null) return null;
        let mapArray: StaticArray<StaticArray<i32> | null> | null = raceTrackData!.getMapArray(); if (JThrowable.pending !== null) return null;
        return new TiledLayer().jinit_TiledLayer_5(JArrays.lenp(JArrays.get(mapArray, 0)), mapArray!.length, raceTrackData!.getMiniTileSetImage(), raceTrackData!.getMiniCellWidth(), raceTrackData!.getMiniCellHeight());
    }
}

