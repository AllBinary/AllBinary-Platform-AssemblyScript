/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.game.layer.waypoint.WaypointBase
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.game.tick.TickableInterface
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.util.BasicArrayListS

@global export class WaypointBehaviorBase extends JObject implements TickableInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.WaypointBehaviorBase";
    }
    ownedWaypointList: BasicArrayList | null = null;
    waypointOverridesAttacking: bool = false;
    waypoint: WaypointBase | null = null;
    steeringVisitorList: BasicArrayList | null = null;

    jfields_WaypointBehaviorBase(): void {
    
    this.waypointOverridesAttacking = true;
    this.waypoint = WaypointBase.NULL_WAYPOINT_BASE;
    this.steeringVisitorList = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    

    jinit_WaypointBehaviorBase_0(): WaypointBehaviorBase {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_WaypointBehaviorBase();
        { const jt = new BasicArrayListS().jinit_BasicArrayListS_1(1); if (JThrowable.pending !== null) return this; this.ownedWaypointList = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp(JObject.jclassOf(this)).getName();
    }
    

    isRunning(): bool {
        return false;
    }
    

    processTick(allBinaryLayerManager: AllBinaryLayerManager | null): void {
    }
    

    getOwnedWaypointList(): BasicArrayList | null {
        return this.ownedWaypointList;
    }
    

    getWaypoint(): WaypointBase | null {
        return this.waypoint;
    }
    

    setWaypoint(waypoint: WaypointBase | null): void {
        if (JThrowable.pending !== null) return;
        this.waypoint = waypoint;
    }
    

    getSteeringVisitorList(): BasicArrayList | null {
        return this.steeringVisitorList;
    }
    

    getMovementLogicAsString(): string | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    isWaypointListEmptyOrOnlyTargets(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    isInSensorRange(layerInterface: CollidableDestroyableDamageableLayer | null, targetDistance: i32): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    getCurrentTargetLayerInterface(): CollidableDestroyableDamageableLayer | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getCurrentTargetingStateString(): string | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    isTrackingWaypoint(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    getCurrentPathGeographicMapCellPosition(): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getCurrentGeographicMapCellHistory(): GeographicMapCellHistory | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    isWaypointOverridesAttacking(): bool {
        return this.waypointOverridesAttacking;
    }
    

    getNextUnvisitedPathGeographicMapCellPosition(): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    needToMove(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    setWaypointPathsList(waypointPathsList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getWaypointPathsList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    setTarget(layerInterface: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    setTargetWithDistance(layerInterface: PathFindingLayerInterface | null, anotherTargetDistance: i32): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    clearTarget(): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    updatePathOnTargetMove(reason: string | null): void {
    }
}

