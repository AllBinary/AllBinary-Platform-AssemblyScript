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
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.game.layer.WaypointBehaviorBase
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.util.BasicArrayList

@global export class WaypointLogHelper extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.WaypointLogHelper";
    }
    @lazy static jv_instance: WaypointLogHelper | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): WaypointLogHelper | null {
        if (!WaypointLogHelper.js_instance) {
            WaypointLogHelper.js_instance = true;
            WaypointLogHelper.jv_instance = new WaypointLogHelper().jinit_WaypointLogHelper_0();
        }
        return WaypointLogHelper.jv_instance;
    }
    static set instance(value: WaypointLogHelper | null) {
        WaypointLogHelper.js_instance = true;
        WaypointLogHelper.jv_instance = value;
    }

    jinit_WaypointLogHelper_0(): WaypointLogHelper {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): WaypointLogHelper | null {
        return WaypointLogHelper.instance;
    }
    

    onWaypointEvent(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, advancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    addWaypointFromBuilding(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, advancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    addWaypointFromBuildingList(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, advancedRTSGameLayer: PathFindingLayerInterface | null, list: BasicArrayList | null): void {
    }
    

    insertWaypoint(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, index: i32, rtsLayer: CollidableDestroyableDamageableLayer | null, waypointName: string | null): void {
    }
    

    insertWaypointList(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, index: i32, rtsLayer: CollidableDestroyableDamageableLayer | null, waypointName: string | null, list: BasicArrayList | null): void {
    }
    

    setRandomGeographicMapCellHistoryList(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, pathsList: BasicArrayList | null): void {
    }
    

    moveAwayFromBuilding(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    needToMove(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior: WaypointBehaviorBase | null): void {
    }
    

    setRandomGeographicMapCellHistory(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    setCurrentPathGeographicMapCellPosition(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, existingCurrentPathGeographicMapCellPosition: GeographicMapCellPosition | null, currentPathGeographicMapCellPosition: GeographicMapCellPosition | null): void {
    }
    

    setNextUnvisitedPathGeographicMapCellPosition(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, existingNextUnvisitedPathGeographicMapCellPosition: GeographicMapCellPosition | null, nextUnvisitedPathGeographicMapCellPosition: GeographicMapCellPosition | null): void {
    }
}

