/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.game.behavior.topview
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType

@global export interface TopViewCharacterInterface {
    

    terrainMove(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, x: i32, y: i32): void;
    

    terrainEvent(x: i32, y: i32, geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, geographicMapCellPosition: GeographicMapCellPosition | null): void;
    

    move(): void;
    

    upp(): void;
    

    leftp(): void;
    

    rightp(): void;
    

    reset(): void;
}

