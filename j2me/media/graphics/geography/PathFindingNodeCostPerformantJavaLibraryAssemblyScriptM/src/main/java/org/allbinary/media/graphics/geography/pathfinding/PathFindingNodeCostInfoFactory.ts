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
// package org.allbinary.media.graphics.geography.pathfinding
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellType

@global export class PathFindingNodeCostInfoFactory extends PathFindingNodeCostInfoFactoryBase {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.PathFindingNodeCostInfoFactory";
    }
    

    jinit_PathFindingNodeCostInfoFactory_1(max_: i32): PathFindingNodeCostInfoFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_PathFindingNodeCostInfoFactoryBase_0();
        return this;
    }
    

    create(geographicMapInterface: BasicGeographicMap | null, goingToGeographicMapCellPosition: GeographicMapCellPosition | null, geographicMapCellPosition: GeographicMapCellPosition | null, costFromStart: i64, costToEnd: i64): void {
    }
    

    getTotalCost(geographicMapInterface: BasicGeographicMap | null, comingFromGeographicMapCellPosition: GeographicMapCellPosition | null, geographicMapCellPosition: GeographicMapCellPosition | null): i64 {
        if (JThrowable.pending !== null) return 0;
        let geographicMapCellType: GeographicMapCellType | null = geographicMapInterface!.getCellTypeAt(comingFromGeographicMapCellPosition); if (JThrowable.pending !== null) return 0;
        let geographicMapCellType2: GeographicMapCellType | null = geographicMapInterface!.getCellTypeAt(geographicMapCellPosition); if (JThrowable.pending !== null) return 0;
        let raceTrackGeographicMapCellType: RaceTrackGeographicMapCellType | null = changetype<RaceTrackGeographicMapCellType | null>(geographicMapCellType);
        let raceTrackGeographicMapCellType2: RaceTrackGeographicMapCellType | null = changetype<RaceTrackGeographicMapCellType | null>(geographicMapCellType2);
        return (<i64>(raceTrackGeographicMapCellType!.getTravelCost())) + (<i64>(raceTrackGeographicMapCellType2!.getTravelCost()));
    }
}

