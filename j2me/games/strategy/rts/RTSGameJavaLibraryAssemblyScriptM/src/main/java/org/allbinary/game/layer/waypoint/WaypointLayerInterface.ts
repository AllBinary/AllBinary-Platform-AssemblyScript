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
// package org.allbinary.game.layer.waypoint
// import org.allbinary.animation.caption.CaptionAnimationHelperBase
// import org.allbinary.game.layer.WaypointBehaviorBase
// import org.allbinary.game.tracking.TrackingEvent
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.util.BasicArrayList

@global export interface WaypointLayerInterface {
    

    init(geographicMapCellHistory: GeographicMapCellHistory | null, geographicMapCellPositionBasicArrayList: BasicArrayList | null): void;
    

    getMoveOutOfBuildAreaPath(geographicMapCellPosition: GeographicMapCellPosition | null): BasicArrayList | null;
    

    setClosestGeographicMapCellHistory(pathsList: BasicArrayList | null): void;
    

    teleportTo(geographicMapCellPosition: GeographicMapCellPosition | null): void;
    

    setLoad(resource: i32): void;
    

    getSurroundingGeographicMapCellPositionList(): BasicArrayList | null;
    

    isSelected(): bool;
    

    shouldAddWaypointFromBuilding(): bool;
    

    isShowMoreCaptionStates(): bool;
    

    trackTo(reason: string | null): void;
    

    trackToDXY(dx: i32, dy: i32): void;
    

    buildingChase(allbinaryLayer: AllBinaryLayer | null, cellPosition: GeographicMapCellPosition | null): bool;
    

    getTrackingEvent(): TrackingEvent | null;
    

    allStop(): void;
    

    isWaypointListEmptyOrOnlyTargets(): bool;
    

    getCurrentGeographicMapCellPosition(): GeographicMapCellPosition | null;
    

    getTopLeftGeographicMapCellPosition(): GeographicMapCellPosition | null;
    

    getCaptionAnimationHelper(): CaptionAnimationHelperBase | null;
    

    getWaypointBehavior(): WaypointBehaviorBase | null;
    

    getWaypointLogHelper(): WaypointLogHelper | null;
    

    getWaypoint2LogHelper(): Waypoint2LogHelper | null;
    

    getWaypointRunnableLogHelper(): WaypointRunnableLogHelper | null;
}

