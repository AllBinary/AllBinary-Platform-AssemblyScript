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
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.media.audio.NoSound
// import org.allbinary.media.audio.Sound
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.pathfinding.MultipassState
// import org.allbinary.media.graphics.geography.pathfinding.PathFindingInfo
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class WaypointBase extends JObject implements EventListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.WaypointBase";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (WaypointBase.jclinitDone) return;
        const jsaved = JThrowable.take(); WaypointBase.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        WaypointBase.jclinitDone = true;
        WaypointBase.jclinit_NULL_WAYPOINT_BASE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_WAYPOINT_BASE: WaypointBase | null = null;
    static get NULL_WAYPOINT_BASE(): WaypointBase | null {
        WaypointBase.jclinit();
        return WaypointBase.jv_NULL_WAYPOINT_BASE;
    }
    static set NULL_WAYPOINT_BASE(value: WaypointBase | null) {
        WaypointBase.jclinit();
        WaypointBase.jv_NULL_WAYPOINT_BASE = value;
    }
    static jclinit_NULL_WAYPOINT_BASE(): void {
        WaypointBase.jv_NULL_WAYPOINT_BASE = new WaypointBase().jinit_WaypointBase_1(NoSound.getInstance());
    }
    connectedWaypointList: BasicArrayList | null = null;
    sound: Sound | null = null;
    allBinaryGameLayerManagerP: AllBinaryGameLayerManager | null = null;

    jfields_WaypointBase(): void {
    this.connectedWaypointList = new BasicArrayListD().jinit_BasicArrayListD_0();
    
    this.allBinaryGameLayerManagerP = AllBinaryGameLayerManager.getNullInstance();
    }
    

    jinit_WaypointBase_1(sound: Sound | null): WaypointBase {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_WaypointBase();
        this.sound = sound;
        return this;
    }
    

    getSound(): Sound | null {
        return this.sound;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        this.allBinaryGameLayerManagerP = allBinaryGameLayerManager;
    }
    

    getConnectedWaypointList(): BasicArrayList | null {
        return this.connectedWaypointList;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log(jnp<EventStrings | null>(EventStrings.getInstance()).PERFORMANCE_MESSAGE, this); if (JThrowable.pending !== null) return;
    }
    

    getPathFindingInfo(geographicMapCellPosition: GeographicMapCellPosition | null): PathFindingInfo | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getPathsList(geographicMapCellPosition: GeographicMapCellPosition | null, pathFindingInfo: PathFindingInfo | null, multipassState: MultipassState | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getPathsListRunnable(geographicMapCellPosition: GeographicMapCellPosition | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getPathsListFromCacheOnly(geographicMapCellPosition: GeographicMapCellPosition | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    visit(unitLayer: PathFindingLayerInterface | null): void {
    }
    

    reset(): void {
    }
    

    getType(): i32 {
        return 0;
    }
}

