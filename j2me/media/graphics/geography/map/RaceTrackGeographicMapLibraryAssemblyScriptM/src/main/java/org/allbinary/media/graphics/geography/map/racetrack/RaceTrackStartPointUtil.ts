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
// import org.allbinary.util.BasicArrayList
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.PointFactory
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.pathfinding.PathFindingInfo
// import org.allbinary.media.graphics.geography.pathfinding.PathFindingNode

@global export class RaceTrackStartPointUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.RaceTrackStartPointUtil";
    }

    jinit_RaceTrackStartPointUtil_0(): RaceTrackStartPointUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static get(geographicMapInterface: BasicGeographicMap | null, pathFindingInfo: PathFindingInfo | null, index: i32): GPoint | null {
        if (JThrowable.pending !== null) return null;
        let list: BasicArrayList | null = pathFindingInfo!.getStartPathFindingNodeList(); if (JThrowable.pending !== null) return null;
        let startPathFindingNode: PathFindingNode | null = changetype<PathFindingNode | null>(list!.get(index)); if (JThrowable.pending !== null) return null;
        let geographicMapCellPosition: GeographicMapCellPosition | null = startPathFindingNode!.geographicMapCellPosition;
        let point: GPoint | null = geographicMapCellPosition!.getPoint(); if (JThrowable.pending !== null) return null;
        return jnp<PointFactory | null>(PointFactory.getInstance()).createXY(point!.getX(), point!.getY() + jnp<AllBinaryTiledLayer | null>(geographicMapInterface!.getAllBinaryTiledLayer()).getHalfCellHeight());
    }
}

