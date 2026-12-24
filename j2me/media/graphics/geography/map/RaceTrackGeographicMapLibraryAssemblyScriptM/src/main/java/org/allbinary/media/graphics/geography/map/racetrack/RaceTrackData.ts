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
// import javax.microedition.lcdui.Image
// import javax.microedition.lcdui.NullImage
// import org.allbinary.graphics.CellPosition
// import org.allbinary.logic.NullUtil

@global export class RaceTrackData extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.RaceTrackData";
    }
    tileSetImage: Image | null = null;
    miniTileSetImage: Image | null = null;
    cellWidth: i32 = 0;
    cellHeight: i32 = 0;
    miniCellWidth: i32 = 0;
    miniCellHeight: i32 = 0;
    mapArray: StaticArray<StaticArray<i32> | null> | null = null;
    cellTypeIdToGeographicMapCellTypeArray: StaticArray<i32> | null = null;
    NO_OVER_PASSES_ARRAY: StaticArray<CellPosition | null> | null = null;
    overPassGeographicMapCellPositionArray: StaticArray<CellPosition | null> | null = null;
    id: JInteger | null = null;

    jfields_RaceTrackData(): void {
    this.tileSetImage = NullImage.NULL_IMAGE;
    this.miniTileSetImage = NullImage.NULL_IMAGE;
    this.cellWidth = 0;
    this.cellHeight = 0;
    this.miniCellWidth = 0;
    this.miniCellHeight = 0;
    this.mapArray = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY_ARRAY;
    this.cellTypeIdToGeographicMapCellTypeArray = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY;
    this.NO_OVER_PASSES_ARRAY = new StaticArray<CellPosition | null>(0);
    this.overPassGeographicMapCellPositionArray = this.NO_OVER_PASSES_ARRAY;
    
    }
    

    jinit_RaceTrackData_7(id: JInteger | null, cellWidth: i32, cellHeight: i32, miniCellWidth: i32, miniCellHeight: i32, cellTypeIdToGeographicMapCellTypeArray: StaticArray<i32> | null, mapArray: StaticArray<StaticArray<i32> | null> | null): RaceTrackData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_RaceTrackData();
        this.id = id;
        this.cellWidth = cellWidth;
        this.cellHeight = cellHeight;
        this.miniCellWidth = miniCellWidth;
        this.miniCellHeight = miniCellHeight;
        this.mapArray = mapArray;
        this.cellTypeIdToGeographicMapCellTypeArray = cellTypeIdToGeographicMapCellTypeArray;
        return this;
    }
    

    setMapArray(mapArray: StaticArray<StaticArray<i32> | null> | null): void {
        if (JThrowable.pending !== null) return;
        this.mapArray = mapArray;
    }
    

    getMapArray(): StaticArray<StaticArray<i32> | null> | null {
        return this.mapArray;
    }
    

    setCellTypeIdToGeographicMapCellTypeArray(cellTypeIdToGeographicMapCellTypeArray: StaticArray<i32> | null): void {
        if (JThrowable.pending !== null) return;
        this.cellTypeIdToGeographicMapCellTypeArray = cellTypeIdToGeographicMapCellTypeArray;
    }
    

    getCellTypeIdToGeographicMapCellTypeArray(): StaticArray<i32> | null {
        return this.cellTypeIdToGeographicMapCellTypeArray;
    }
    

    setCellWidth(cellWidth: i32): void {
        if (JThrowable.pending !== null) return;
        this.cellWidth = cellWidth;
    }
    

    getCellWidth(): i32 {
        return this.cellWidth;
    }
    

    setCellHeight(cellHeight: i32): void {
        if (JThrowable.pending !== null) return;
        this.cellHeight = cellHeight;
    }
    

    getCellHeight(): i32 {
        return this.cellHeight;
    }
    

    getOverPassGeographicMapCellPositionArray(): StaticArray<CellPosition | null> | null {
        return this.overPassGeographicMapCellPositionArray;
    }
    

    setOverPassGeographicMapCellPositionArray(overPassGeographicMapCellPositionArray: StaticArray<CellPosition | null> | null): void {
        if (JThrowable.pending !== null) return;
        this.overPassGeographicMapCellPositionArray = overPassGeographicMapCellPositionArray;
    }
    

    getTileSetImage(): Image | null {
        return this.tileSetImage;
    }
    

    setTileSetImage(tileSetImage: Image | null): void {
        if (JThrowable.pending !== null) return;
        this.tileSetImage = tileSetImage;
    }
    

    getMiniTileSetImage(): Image | null {
        return this.miniTileSetImage;
    }
    

    setMiniTileSetImage(miniTileSetImage: Image | null): void {
        if (JThrowable.pending !== null) return;
        this.miniTileSetImage = miniTileSetImage;
    }
    

    getMiniCellWidth(): i32 {
        return this.miniCellWidth;
    }
    

    setMiniCellWidth(miniCellWidth: i32): void {
        if (JThrowable.pending !== null) return;
        this.miniCellWidth = miniCellWidth;
    }
    

    getMiniCellHeight(): i32 {
        return this.miniCellHeight;
    }
    

    setMiniCellHeight(miniCellHeight: i32): void {
        if (JThrowable.pending !== null) return;
        this.miniCellHeight = miniCellHeight;
    }
    

    setId(id: JInteger | null): void {
        if (JThrowable.pending !== null) return;
        this.id = id;
    }
    

    getId(): JInteger | null {
        return this.id;
    }
}

