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
// package org.allbinary.game.layer.waypoint
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.geological.resources.GeologicalGeographicMapCellPosition
// import org.allbinary.game.layer.geological.resources.GeologicalResource
// import org.allbinary.game.layer.unit.UnitLayer
// import org.allbinary.game.layer.unit.UnitWaypointBehavior
// import org.allbinary.media.audio.WorkSound
// import org.allbinary.util.BasicArrayList
// import org.allbinary.logic.math.SmallIntegerSingletonFactory

@global export class WorkWaypoint extends Waypoint {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.WorkWaypoint";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (WorkWaypoint.jclinitDone) return;
        const jsaved = JThrowable.take(); WorkWaypoint.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        WorkWaypoint.jclinitDone = true;
        WorkWaypoint.jclinit_ID(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_ID: JInteger | null = null;
    static get ID(): JInteger | null {
        WorkWaypoint.jclinit();
        return WorkWaypoint.jv_ID;
    }
    static set ID(value: JInteger | null) {
        WorkWaypoint.jclinit();
        WorkWaypoint.jv_ID = value;
    }
    static jclinit_ID(): void {
        WorkWaypoint.jv_ID = jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(25);
    }
    

    jinit_WorkWaypoint_1(ownerLayer: PathFindingLayerInterface | null): WorkWaypoint {
        if (JThrowable.pending !== null) return this;
        super.jinit_Waypoint_2(ownerLayer, WorkSound.getInstance()); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    visit_1_UnitLayer(unitLayer: UnitLayer | null): void {
        if (JThrowable.pending !== null) return;
        if (JArrays.get(unitLayer!.getGroupInterface(), 0) != JArrays.get(this.ownerLayer!.getGroupInterface(), 0)) { if (JThrowable.pending !== null) return;
            return;
        } if (JThrowable.pending !== null) return;
        let size: i32 = jnp(this.getConnectedWaypointList()).size(); if (JThrowable.pending !== null) return;
        if (size > 0) {
            let occupyList: BasicArrayList | null = jnp(this.ownerLayer!.getGeographicMapCellPositionArea()).getOccupyingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return;
            let outOfResources: bool = true;
            let geologicalGeographicMapCellPosition: GeologicalGeographicMapCellPosition | null = null;
            let geologicalResource: GeologicalResource | null = null;
            for (let index: i32 = occupyList!.size(); (--index >= 0) && JThrowable.pending === null; ) {
                { const jt = changetype<GeologicalGeographicMapCellPosition | null>(occupyList!.get(index)); if (JThrowable.pending !== null) return; geologicalGeographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return;
                { const jt = geologicalGeographicMapCellPosition!.getGeologicalResource(); if (JThrowable.pending !== null) return; geologicalResource = jt; }; if (JThrowable.pending !== null) return;
                if (geologicalResource!.getTotal() >= 1) { if (JThrowable.pending !== null) return;
                    outOfResources = false;
                    let maxResourceLoad: i32 = (<i32>(unitLayer!.getMaxResourceLoad())); if (JThrowable.pending !== null) return;
                    geologicalResource!.remove(maxResourceLoad); if (JThrowable.pending !== null) return;
                    unitLayer!.setLoad(maxResourceLoad); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            let waypointInfoHudPaintable: WaypointInfoHudPaintable | null = changetype<WaypointInfoHudPaintable | null>(this.ownerLayer!.getHudPaintable()); if (JThrowable.pending !== null) return;
            if (this.ownerLayer == waypointInfoHudPaintable!.getRtsLayer()) { if (JThrowable.pending !== null) return;
                waypointInfoHudPaintable!.updateSelectionInfo(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            if (!outOfResources) {
                let unitWaypointBehavior: UnitWaypointBehavior | null = changetype<UnitWaypointBehavior | null>(unitLayer!.getWaypointBehavior()); if (JThrowable.pending !== null) return;
                let rtsLayer: RTSLayer | null = null;
                while ((jnp(this.getConnectedWaypointList()).size() > 0) && JThrowable.pending === null) {
                    { const jt = changetype<RTSLayer | null>(jnp(this.getConnectedWaypointList()).get(0)); if (JThrowable.pending !== null) return; rtsLayer = jt; }; if (JThrowable.pending !== null) return;
                    if (rtsLayer!.isDestroyed()) { if (JThrowable.pending !== null) return;
                        jnp(this.getConnectedWaypointList()).remove(rtsLayer); if (JThrowable.pending !== null) return;
                    } else { if (JThrowable.pending !== null) return;
                        unitWaypointBehavior!.insertWaypoint(0, rtsLayer); if (JThrowable.pending !== null) return;
                        break;
                    } if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getType(): i32 {
        return 2;
    }
}

