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
// package org.allbinary.media.graphics.geography.pathfinding
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition

@global export interface PathFindingNodeCostInfoFactoryBaseInterface {
    

    create(geographicMapInterface: BasicGeographicMap | null, comingFromGeographicMapCellPosition: GeographicMapCellPosition | null, geographicMapCellPosition: GeographicMapCellPosition | null, costFromStart: i64, costToEnd: i64): void;
    

    getTotalCost(geographicMapInterface: BasicGeographicMap | null, comingFromGeographicMapCellPosition: GeographicMapCellPosition | null, geographicMapCellPosition: GeographicMapCellPosition | null): i64;
}

