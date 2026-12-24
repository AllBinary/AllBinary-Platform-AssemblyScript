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
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.util.BasicArrayList

@global export class Waypoint2LogHelper extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.Waypoint2LogHelper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (Waypoint2LogHelper.jclinitDone) return;
        const jsaved = JThrowable.take(); Waypoint2LogHelper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        Waypoint2LogHelper.jclinitDone = true;
        Waypoint2LogHelper.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Waypoint2LogHelper | null = null;
    static get instance(): Waypoint2LogHelper | null {
        Waypoint2LogHelper.jclinit();
        return Waypoint2LogHelper.jv_instance;
    }
    static set instance(value: Waypoint2LogHelper | null) {
        Waypoint2LogHelper.jclinit();
        Waypoint2LogHelper.jv_instance = value;
    }
    static jclinit_instance(): void {
        Waypoint2LogHelper.jv_instance = new Waypoint2LogHelper().jinit_Waypoint2LogHelper_0();
    }

    jinit_Waypoint2LogHelper_0(): Waypoint2LogHelper {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): Waypoint2LogHelper | null {
        return Waypoint2LogHelper.instance;
    }
    

    initRange(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, closeRange: i32, sensorRange: i32): void {
    }
    

    processPossibleTarget(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior2: WaypointBehaviorBase | null, layerInterface: PathFindingLayerInterface | null, anotherTargetDistance: i32, isShorterThanCurrentTargetDistance: bool, isCurrentTargetDestroyed: bool): void {
    }
    

    processSetTarget(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior2: WaypointBehaviorBase | null, layerInterface: PathFindingLayerInterface | null, anotherTargetDistance: i32): void {
    }
    

    processPossibleTargetCloser(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior2: WaypointBehaviorBase | null, layerInterface: PathFindingLayerInterface | null, anotherTargetDistance: i32): void {
    }
    

    setTarget(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior2: WaypointBehaviorBase | null, layerInterface: PathFindingLayerInterface | null, anotherTargetDistance: i32): void {
    }
    

    setTargetPath(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    setTargetPathIgnoreNewPath(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior2: WaypointBehaviorBase | null): void {
    }
    

    processWaypoint(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior2: WaypointBehaviorBase | null, targetLayer: PathFindingLayerInterface | null, size: i32): void {
    }
    

    processWaypointTracked(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior2: WaypointBehaviorBase | null): void {
    }
    

    processWaypointTrackedVisit(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, geographicMapCellPosition: GeographicMapCellPosition | null): void {
    }
    

    processWaypointTrackedWithoutProgress(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, reason: string | null): void {
    }
    

    wander(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    targetDestroyed(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    processTargeting(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, dx: i32, dy: i32): void {
    }
    

    processTargetingNonWayPoint(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, dx: i32, dy: i32): void {
    }
    

    removeWaypoint(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior2: WaypointBehaviorBase | null, waypointLayer: PathFindingLayerInterface | null, reason: string | null): void {
    }
    

    removeWaypointList(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior2: WaypointBehaviorBase | null, list: BasicArrayList | null): void {
    }
    

    removeWaypointClear(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    clearTarget(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    addWaypointFromUser(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, advancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    targetMovedSoRetarget(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
}

