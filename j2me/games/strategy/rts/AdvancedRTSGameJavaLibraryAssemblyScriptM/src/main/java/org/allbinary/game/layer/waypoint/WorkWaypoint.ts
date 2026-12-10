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
        WorkWaypoint.jv_ID = SmallIntegerSingletonFactory.getInstance()!.getAt(25);
    }
    

    jinit_WorkWaypoint_1(ownerLayer: PathFindingLayerInterface | null): WorkWaypoint {
        super.jinit_Waypoint_2(ownerLayer, WorkSound.getInstance());
        return this;
    }
    

    visit_1_UnitLayer(unitLayer: UnitLayer | null): void {
        if (unitLayer!.getGroupInterface()![0] != this.ownerLayer!.getGroupInterface()![0]) {
            return;
        } if (JThrowable.pending !== null) return;
        let size: i32 = this.getConnectedWaypointList()!.size(); if (JThrowable.pending !== null) return;
        if (size > 0) {
            let occupyList: BasicArrayList | null = this.ownerLayer!.getGeographicMapCellPositionArea()!.getOccupyingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return;
            let outOfResources: bool = true;
            let geologicalGeographicMapCellPosition: GeologicalGeographicMapCellPosition | null = null;
            let geologicalResource: GeologicalResource | null = null;
            for (let index: i32 = occupyList!.size(); --index >= 0; ) {
                geologicalGeographicMapCellPosition = changetype<GeologicalGeographicMapCellPosition | null>(occupyList!.get(index)); if (JThrowable.pending !== null) return;
                geologicalResource = geologicalGeographicMapCellPosition!.getGeologicalResource(); if (JThrowable.pending !== null) return;
                if (geologicalResource!.getTotal() >= 1) {
                    outOfResources = false;
                    let maxResourceLoad: i32 = (<i32>(unitLayer!.getMaxResourceLoad())); if (JThrowable.pending !== null) return;
                    geologicalResource!.remove(maxResourceLoad); if (JThrowable.pending !== null) return;
                    unitLayer!.setLoad(maxResourceLoad); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            let waypointInfoHudPaintable: WaypointInfoHudPaintable | null = changetype<WaypointInfoHudPaintable | null>(this.ownerLayer!.getHudPaintable()); if (JThrowable.pending !== null) return;
            if (this.ownerLayer == waypointInfoHudPaintable!.getRtsLayer()) {
                waypointInfoHudPaintable!.updateSelectionInfo(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            if (!outOfResources) {
                let unitWaypointBehavior: UnitWaypointBehavior | null = changetype<UnitWaypointBehavior | null>(unitLayer!.getWaypointBehavior()); if (JThrowable.pending !== null) return;
                let rtsLayer: RTSLayer | null = null;
                while (this.getConnectedWaypointList()!.size() > 0) {
                    rtsLayer = changetype<RTSLayer | null>(this.getConnectedWaypointList()!.get(0)); if (JThrowable.pending !== null) return;
                    if (rtsLayer!.isDestroyed()) {
                        this.getConnectedWaypointList()!.remove(rtsLayer); if (JThrowable.pending !== null) return;
                    } else {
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

