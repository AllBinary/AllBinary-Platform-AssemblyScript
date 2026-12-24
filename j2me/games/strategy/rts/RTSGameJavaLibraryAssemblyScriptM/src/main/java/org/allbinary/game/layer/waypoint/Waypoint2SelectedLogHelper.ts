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
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonSeps
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.math.PositionStrings
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.util.BasicArrayList

@global export class Waypoint2SelectedLogHelper extends Waypoint2LogHelper {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.Waypoint2SelectedLogHelper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (Waypoint2SelectedLogHelper.jclinitDone) return;
        const jsaved = JThrowable.take(); Waypoint2SelectedLogHelper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        Waypoint2SelectedLogHelper.jclinitDone = true;
        Waypoint2SelectedLogHelper.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: Waypoint2SelectedLogHelper | null = null;
    static get instanceC(): Waypoint2SelectedLogHelper | null {
        Waypoint2SelectedLogHelper.jclinit();
        return Waypoint2SelectedLogHelper.jv_instanceC;
    }
    static set instanceC(value: Waypoint2SelectedLogHelper | null) {
        Waypoint2SelectedLogHelper.jclinit();
        Waypoint2SelectedLogHelper.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        Waypoint2SelectedLogHelper.jv_instanceC = new Waypoint2SelectedLogHelper().jinit_Waypoint2SelectedLogHelper_0();
    }
    logUtil: LogUtil | null = null;
    commonSeps: CommonSeps | null = null;
    positionStrings: PositionStrings | null = null;
    stringUtil: StringUtil | null = null;
    ENEMY_POSSIBLE_TARGET: string | null = null;
    CLOSE_RANGE: string | null = null;
    SENSOR_RANGE: string | null = null;
    ONLY_TARGETS: string | null = null;
    SHORTER_THAN_CURRENT_TARGET_DISTANCE: string | null = null;
    CURRENT_TARGET_DESTROYED: string | null = null;
    CURRENT_TARGET_NOT_AVAILABLE: string | null = null;
    PROCESS_POSSIBLE_TARGET: string | null = null;

    jfields_Waypoint2SelectedLogHelper(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonSeps = CommonSeps.getInstance();
    this.positionStrings = PositionStrings.getInstance();
    this.stringUtil = StringUtil.getInstance();
    this.ENEMY_POSSIBLE_TARGET = " Enemy Possible Target: ";
    this.CLOSE_RANGE = "closeRange: ";
    this.SENSOR_RANGE = " sensorRange: ";
    this.ONLY_TARGETS = " Only Targets: ";
    this.SHORTER_THAN_CURRENT_TARGET_DISTANCE = " isShorterThanCurrentTargetDistance: ";
    this.CURRENT_TARGET_DESTROYED = " isCurrentTargetDestroyed: ";
    this.CURRENT_TARGET_NOT_AVAILABLE = " isCurrentTargetNotAvailable: ";
    this.PROCESS_POSSIBLE_TARGET = "selected: processPossibleTarget1";
    }

    jinit_Waypoint2SelectedLogHelper_0(): Waypoint2SelectedLogHelper {
        super.jinit_Waypoint2LogHelper_0();
        this.jfields_Waypoint2SelectedLogHelper();
        return this;
    }
    

    static getInstance(): Waypoint2LogHelper | null {
        return Waypoint2SelectedLogHelper.instanceC;
    }
    

    initRange(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, closeRange: i32, sensorRange: i32): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.CLOSE_RANGE); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(closeRange); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.SENSOR_RANGE); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(sensorRange); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: initRange"); if (JThrowable.pending !== null) return;
    }
    

    processPossibleTarget(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, waypointBehaviorBase: WaypointBehaviorBase | null, layerInterface: PathFindingLayerInterface | null, anotherTargetDistance: i32, isShorterThanCurrentTargetDistance: bool, isCurrentTargetDestroyed: bool): void {
        if (JThrowable.pending !== null) return;
        if (waypointBehaviorBase!.isWaypointListEmptyOrOnlyTargets() && waypointBehaviorBase!.isInSensorRange(changetype<CollidableDestroyableDamageableLayer | null>(layerInterface), anotherTargetDistance)) { if (JThrowable.pending !== null) return;
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
            stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
            stringBuffer!.append(this.ONLY_TARGETS); if (JThrowable.pending !== null) return;
            stringBuffer!.appendboolean(waypointBehaviorBase!.isWaypointListEmptyOrOnlyTargets()); if (JThrowable.pending !== null) return;
            stringBuffer!.append(this.SHORTER_THAN_CURRENT_TARGET_DISTANCE); if (JThrowable.pending !== null) return;
            stringBuffer!.appendboolean(isShorterThanCurrentTargetDistance); if (JThrowable.pending !== null) return;
            stringBuffer!.append(this.CURRENT_TARGET_DESTROYED); if (JThrowable.pending !== null) return;
            stringBuffer!.appendboolean(isCurrentTargetDestroyed); if (JThrowable.pending !== null) return;
            stringBuffer!.append(this.CURRENT_TARGET_NOT_AVAILABLE); if (JThrowable.pending !== null) return;
            stringBuffer!.appendboolean((waypointBehaviorBase!.getCurrentTargetLayerInterface() == null)); if (JThrowable.pending !== null) return;
            this.logUtil!.putF(JObject.jtoString(stringBuffer), this, this.PROCESS_POSSIBLE_TARGET); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processSetTarget(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, waypointBehaviorBase: WaypointBehaviorBase | null, layerInterface: PathFindingLayerInterface | null, anotherTargetDistance: i32): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(waypointBehaviorBase!.getCurrentTargetingStateString()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.ENEMY_POSSIBLE_TARGET); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(layerInterface)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" anotherTargetDistance: "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(anotherTargetDistance); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: processPossibleTarget2"); if (JThrowable.pending !== null) return;
    }
    

    processPossibleTargetCloser(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, waypointBehaviorBase: WaypointBehaviorBase | null, layerInterface: PathFindingLayerInterface | null, anotherTargetDistance: i32): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(waypointBehaviorBase!.getCurrentTargetingStateString()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.ENEMY_POSSIBLE_TARGET); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(layerInterface)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" anotherTargetDistance: "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(anotherTargetDistance); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: processPossibleTarget3"); if (JThrowable.pending !== null) return;
    }
    

    setTarget(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, waypointBehaviorBase: WaypointBehaviorBase | null, layerInterface: PathFindingLayerInterface | null, anotherTargetDistance: i32): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(waypointBehaviorBase!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" targeting: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(layerInterface)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" at: "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(anotherTargetDistance); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" instead of: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(waypointBehaviorBase!.getCurrentTargetingStateString()); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: setTarget"); if (JThrowable.pending !== null) return;
    }
    

    setTargetPath(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF("Target Destroyed", this, "selected: setTargetPath"); if (JThrowable.pending !== null) return;
    }
    

    setTargetPathIgnoreNewPath(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, waypointBehaviorBase: WaypointBehaviorBase | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Set Path To Target: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(jnp<CollidableDestroyableDamageableLayer | null>(waypointBehaviorBase!.getCurrentTargetLayerInterface()).getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.stringUtil!.toString1(waypointBehaviorBase!.getCurrentTargetLayerInterface())); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: setTargetPath"); if (JThrowable.pending !== null) return;
    }
    

    processWaypoint(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, waypointBehaviorBase: WaypointBehaviorBase | null, targetLayer: PathFindingLayerInterface | null, size: i32): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Size: "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(size); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Waypoint: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(targetLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Target: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.stringUtil!.toString1(waypointBehaviorBase!.getCurrentTargetLayerInterface())); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" isTrackingWaypoint: "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendboolean(waypointBehaviorBase!.isTrackingWaypoint()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" WaypointOverridesAttacking: "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendboolean(waypointBehaviorBase!.isWaypointOverridesAttacking()); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: processWaypoint"); if (JThrowable.pending !== null) return;
    }
    

    processWaypointTracked(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, waypointBehaviorBase: WaypointBehaviorBase | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" currentPathGeographicMapCellPosition: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.stringUtil!.toString1(waypointBehaviorBase!.getCurrentPathGeographicMapCellPosition())); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" nextUnvisitedPathGeographicMapCellPosition: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.stringUtil!.toString1(waypointBehaviorBase!.getNextUnvisitedPathGeographicMapCellPosition())); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Tracked: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.stringUtil!.toString1(jnp<GeographicMapCellHistory | null>(waypointBehaviorBase!.getCurrentGeographicMapCellHistory()).getTracked())); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: processWaypoint"); if (JThrowable.pending !== null) return;
    }
    

    processWaypointTrackedVisit(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, geographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Visited: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.stringUtil!.toString1(geographicMapCellPosition)); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: processWaypoint"); if (JThrowable.pending !== null) return;
    }
    

    processWaypointTrackedWithoutProgress(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, reason: string | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(reason)), this, "turnTo"); if (JThrowable.pending !== null) return;
    }
    

    wander(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName(), this, "wander"); if (JThrowable.pending !== null) return;
    }
    

    targetDestroyed(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" Target Destroyed")), this, "selected: processTargeting"); if (JThrowable.pending !== null) return;
    }
    

    processTargeting(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, dx: i32, dy: i32): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.positionStrings!.DX_LABEL); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(dx); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.positionStrings!.DY_LABEL); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(dy); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: processTargeting"); if (JThrowable.pending !== null) return;
    }
    

    processTargetingNonWayPoint(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, dx: i32, dy: i32): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Targeting Non Waypoint "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.positionStrings!.DX_LABEL); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(dx); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.positionStrings!.DY_LABEL); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(dy); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: processTargeting"); if (JThrowable.pending !== null) return;
    }
    

    removeWaypoint(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior2: WaypointBehaviorBase | null, waypointLayer: PathFindingLayerInterface | null, reason: string | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(unitWaypointBehavior2!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" remove: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(waypointLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" because: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(reason); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: removeWaypoint"); if (JThrowable.pending !== null) return;
    }
    

    removeWaypointList(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior2: WaypointBehaviorBase | null, list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(unitWaypointBehavior2!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Waypoints: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.stringUtil!.toString1(list)); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: removeWaypoint"); if (JThrowable.pending !== null) return;
    }
    

    removeWaypointClear(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" Clearing removed waypoint")), this, "selected: removeWaypoint"); if (JThrowable.pending !== null) return;
    }
    

    clearTarget(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" Cleared Target")), this, "selected: clearTarget"); if (JThrowable.pending !== null) return;
    }
    

    addWaypointFromUser(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, advancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Adding Waypoint to Selected: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(advancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        if (advancedRTSGameLayer!.getParentLayer() != null) { if (JThrowable.pending !== null) return;
            stringBuffer!.append(" With Parent: "); if (JThrowable.pending !== null) return;
            stringBuffer!.append(changetype<NamedInterface | null>(advancedRTSGameLayer!.getParentLayer())!.getName()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: onWaypointEvent"); if (JThrowable.pending !== null) return;
    }
    

    targetMovedSoRetarget(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" - target moved so retargeting")), this, "turnTo"); if (JThrowable.pending !== null) return;
    }
}

