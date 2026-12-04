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
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.layer.Layer

@global export interface GeographicMapInterface {
    

    getId(): JInteger | null;
    

    getName(): string | null;
    

    reset(): void;
    

    getAllBinaryTiledLayer(): AllBinaryTiledLayer | null;
    

    getCellPositionsAt(layer: Layer | null, currentCellPositionArray: StaticArray<StaticArray<GeographicMapCellPosition | null> | null> | null, cellPositionArray: StaticArray<StaticArray<GeographicMapCellPosition | null> | null> | null): bool;
    

    getCellPositionAtXY(x: i32, y: i32): GeographicMapCellPosition | null;
    

    getCellPositionAtXYNoThrow(x: i32, y: i32): GeographicMapCellPosition | null;
    

    getCellTypeFromMapCellTypeInt(cellTypeId: i32): i32;
    

    getCellTypeAtXY(x: i32, y: i32): GeographicMapCellType | null;
    

    getCellTypeAt(geographicMapCellPosition: GeographicMapCellPosition | null): GeographicMapCellType | null;
    

    getGeographicMapCellPositionFactory(): BasicGeographicMapCellPositionFactory | null;
    

    getGeographicMapCellPositionFactoryInterface(): GeographicMapCellPositionFactoryInterface | null;
    

    getForegroundBasicColor(): BasicColor | null;
    

    getBackgroundBasicColor(): BasicColor | null;
}

