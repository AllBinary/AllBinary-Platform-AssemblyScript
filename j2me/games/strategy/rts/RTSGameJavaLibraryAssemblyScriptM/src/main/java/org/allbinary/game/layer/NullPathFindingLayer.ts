/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.game.layer
// import org.allbinary.animation.caption.CaptionAnimationHelperBase
// import org.allbinary.game.identification.Group
// import org.allbinary.game.layer.waypoint.Waypoint2LogHelper
// import org.allbinary.game.layer.waypoint.WaypointLogHelper
// import org.allbinary.game.layer.waypoint.WaypointRunnableLogHelper
// import org.allbinary.game.tracking.TrackingEvent
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.util.BasicArrayList

@global export class NullPathFindingLayer extends JObject implements PathFindingLayerInterface, GameKeyEventSourceInterface, GroupInterfaceCompositeInterface, DestroyableInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.NullPathFindingLayer";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullPathFindingLayer.jclinitDone) return;
        const jsaved = JThrowable.take(); NullPathFindingLayer.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullPathFindingLayer.jclinitDone = true;
        NullPathFindingLayer.jclinit_NULL_PATH_FINDING_LAYER(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_PATH_FINDING_LAYER: NullPathFindingLayer | null = null;
    static get NULL_PATH_FINDING_LAYER(): NullPathFindingLayer | null {
        NullPathFindingLayer.jclinit();
        return NullPathFindingLayer.jv_NULL_PATH_FINDING_LAYER;
    }
    static set NULL_PATH_FINDING_LAYER(value: NullPathFindingLayer | null) {
        NullPathFindingLayer.jclinit();
        NullPathFindingLayer.jv_NULL_PATH_FINDING_LAYER = value;
    }
    static jclinit_NULL_PATH_FINDING_LAYER(): void {
        NullPathFindingLayer.jv_NULL_PATH_FINDING_LAYER = new NullPathFindingLayer().jinit_NullPathFindingLayer_0();
    }

    jinit_NullPathFindingLayer_0(): NullPathFindingLayer {
        super.jinit_JObject_0();
        return this;
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getEndGeographicMapCellPositionList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    shouldHandleStartSameAsEnd(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    getGeographicMapCellPositionArea(): GeographicMapCellPositionAreaBase | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getHudPaintable(): SelectionHudPaintable | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    handleCost(ownerLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getParentLayer(): PathFindingLayerInterface | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getRTSLayer2LogHelper(): RTSLayer2LogHelper | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    setTarget(targetGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    init(geographicMapCellHistory: GeographicMapCellHistory | null, geographicMapCellPositionBasicArrayList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getMoveOutOfBuildAreaPath(geographicMapCellPosition: GeographicMapCellPosition | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    setClosestGeographicMapCellHistory(pathsList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    teleportTo(geographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    setLoad(resource: i32): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getSurroundingGeographicMapCellPositionList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    isSelected(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    shouldAddWaypointFromBuilding(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    isShowMoreCaptionStates(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    trackTo(reason: string | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    trackToDXY(dx: i32, dy: i32): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    buildingChase(allbinaryLayer: AllBinaryLayer | null, cellPosition: GeographicMapCellPosition | null): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    getTrackingEvent(): TrackingEvent | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    allStop(): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    isWaypointListEmptyOrOnlyTargets(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    getCurrentGeographicMapCellPosition(): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getTopLeftGeographicMapCellPosition(): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getCaptionAnimationHelper(): CaptionAnimationHelperBase | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getWaypointBehavior(): WaypointBehaviorBase | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getWaypointLogHelper(): WaypointLogHelper | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getWaypoint2LogHelper(): Waypoint2LogHelper | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getWaypointRunnableLogHelper(): WaypointRunnableLogHelper | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getGroupInterface(): StaticArray<Group | null> | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    isDestroyed(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    getSourceId(): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
}

