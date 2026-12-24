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
// package org.allbinary.game.input.form
// import org.allbinary.game.layer.AdvancedRTSGameLayer
// import org.allbinary.game.layer.NullPathFindingLayer
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.RTSLayerEvent
// import org.allbinary.game.layer.unit.UnitLayer
// import org.allbinary.game.layer.unit.UnitWaypointBehavior
// import org.allbinary.util.BasicArrayList
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.communication.log.LogUtil

@global export class AssignWaypointsUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.game.input.form.AssignWaypointsUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AssignWaypointsUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); AssignWaypointsUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AssignWaypointsUtil.jclinitDone = true;
        AssignWaypointsUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AssignWaypointsUtil | null = null;
    static get instance(): AssignWaypointsUtil | null {
        AssignWaypointsUtil.jclinit();
        return AssignWaypointsUtil.jv_instance;
    }
    static set instance(value: AssignWaypointsUtil | null) {
        AssignWaypointsUtil.jclinit();
        AssignWaypointsUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        AssignWaypointsUtil.jv_instance = new AssignWaypointsUtil().jinit_AssignWaypointsUtil_0();
    }
    logUtil: LogUtil | null = null;
    WAYPOINT_EVENT: RTSLayerEvent | null = null;

    jfields_AssignWaypointsUtil(): void {
    this.logUtil = LogUtil.getInstance();
    this.WAYPOINT_EVENT = new RTSLayerEvent().jinit_RTSLayerEvent_1(NullPathFindingLayer.NULL_PATH_FINDING_LAYER);
    }

    jinit_AssignWaypointsUtil_0(): AssignWaypointsUtil {
        super.jinit_JObject_0();
        this.jfields_AssignWaypointsUtil();
        return this;
    }
    

    static getInstance(): AssignWaypointsUtil | null {
        return AssignWaypointsUtil.instance;
    }
    

    set(unitLayer: UnitLayer | null, ownerAdvancedRTSGameLayer: AdvancedRTSGameLayer | null): void {
        if (JThrowable.pending !== null) return;
        do {
            let list: BasicArrayList | null = jnn(jnn(ownerAdvancedRTSGameLayer).getWaypointBehavior()).getOwnedWaypointList(); if (JThrowable.pending !== null) break;
            let unitWaypointBehavior: UnitWaypointBehavior | null = changetype<UnitWaypointBehavior | null>(jnn(unitLayer).getWaypointBehavior()); if (JThrowable.pending !== null) break;
            for (let index: i32 = jnn(list).size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
                let ownedWaypointLayer: RTSLayer | null = changetype<RTSLayer | null>(jnn(list).get(index)); if (JThrowable.pending !== null) break;
                jnn(this.WAYPOINT_EVENT).setRtsLayer(changetype<PathFindingLayerInterface | null>(ownedWaypointLayer)); if (JThrowable.pending !== null) break;
                jnn(unitWaypointBehavior).onWaypointEvent(this.WAYPOINT_EVENT); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            let waypointLayer: PathFindingLayerInterface | null = jnn(PrimaryWaypointHelper.getInstance()).getWaypointLayer(); if (JThrowable.pending !== null) break;
            if (changetype<Object | null>(waypointLayer) != changetype<Object | null>(NullPathFindingLayer.NULL_PATH_FINDING_LAYER)) { if (JThrowable.pending !== null) break;
                jnn(this.WAYPOINT_EVENT).setRtsLayer(waypointLayer); if (JThrowable.pending !== null) break;
                jnn(unitWaypointBehavior).onWaypointEvent(this.WAYPOINT_EVENT); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, "set", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

