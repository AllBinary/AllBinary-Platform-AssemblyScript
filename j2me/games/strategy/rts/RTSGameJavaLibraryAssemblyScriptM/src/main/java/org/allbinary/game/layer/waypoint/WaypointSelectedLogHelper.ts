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
// import org.allbinary.string.CommonLabels
// import org.allbinary.string.CommonSeps
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.util.BasicArrayList

@global export class WaypointSelectedLogHelper extends WaypointLogHelper {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.WaypointSelectedLogHelper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (WaypointSelectedLogHelper.jclinitDone) return;
        const jsaved = JThrowable.take(); WaypointSelectedLogHelper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        WaypointSelectedLogHelper.jclinitDone = true;
        WaypointSelectedLogHelper.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: WaypointSelectedLogHelper | null = null;
    static get instanceC(): WaypointSelectedLogHelper | null {
        WaypointSelectedLogHelper.jclinit();
        return WaypointSelectedLogHelper.jv_instanceC;
    }
    static set instanceC(value: WaypointSelectedLogHelper | null) {
        WaypointSelectedLogHelper.jclinit();
        WaypointSelectedLogHelper.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        WaypointSelectedLogHelper.jv_instanceC = new WaypointSelectedLogHelper().jinit_WaypointSelectedLogHelper_0();
    }
    logUtil: LogUtil | null = null;
    commonSeps: CommonSeps | null = null;
    stringUtil: StringUtil | null = null;

    jfields_WaypointSelectedLogHelper(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonSeps = CommonSeps.getInstance();
    this.stringUtil = StringUtil.getInstance();
    }

    jinit_WaypointSelectedLogHelper_0(): WaypointSelectedLogHelper {
        super.jinit_WaypointLogHelper_0();
        this.jfields_WaypointSelectedLogHelper();
        return this;
    }
    

    static getInstance(): WaypointSelectedLogHelper | null {
        return WaypointSelectedLogHelper.instanceC;
    }
    

    onWaypointEvent(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, advancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" onWaypointEvent: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(advancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        if (advancedRTSGameLayer!.getParentLayer() != null) { if (JThrowable.pending !== null) return;
            stringBuffer!.append(" With Parent: "); if (JThrowable.pending !== null) return;
            stringBuffer!.append(changetype<NamedInterface | null>(advancedRTSGameLayer!.getParentLayer())!.getName()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "onWaypointEvent"); if (JThrowable.pending !== null) return;
    }
    

    addWaypointFromBuilding(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, advancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Adding Waypoint: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(advancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        if (advancedRTSGameLayer!.getParentLayer() != null) { if (JThrowable.pending !== null) return;
            stringBuffer!.append(" With Parent: "); if (JThrowable.pending !== null) return;
            stringBuffer!.append(changetype<NamedInterface | null>(advancedRTSGameLayer!.getParentLayer())!.getName()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: onWaypointEvent"); if (JThrowable.pending !== null) return;
    }
    

    addWaypointFromBuildingList(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, advancedRTSGameLayer: PathFindingLayerInterface | null, list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Waypoints: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.stringUtil!.toString1(list)); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: onWaypointEvent"); if (JThrowable.pending !== null) return;
    }
    

    insertWaypoint(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, index: i32, rtsLayer: CollidableDestroyableDamageableLayer | null, waypointName: string | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(waypointName); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Insert: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(rtsLayer!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" for Waypoint: "); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: insertWaypoint"); if (JThrowable.pending !== null) return;
    }
    

    insertWaypointList(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, index: i32, rtsLayer: CollidableDestroyableDamageableLayer | null, waypointName: string | null, list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(waypointName); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Insert: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(rtsLayer!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" Waypoints: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.stringUtil!.toString1(list)); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: insertWaypoint"); if (JThrowable.pending !== null) return;
    }
    

    setRandomGeographicMapCellHistoryList(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, pathsList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = pathsList!.size(); if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).START); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(size); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" -> "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.stringUtil!.toString1(pathsList)); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selected: setRandomGeographicMapCellHistory"); if (JThrowable.pending !== null) return;
    }
    

    moveAwayFromBuilding(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" Trying to move away from building")), this, "selected: moveAwayFromBuilding"); if (JThrowable.pending !== null) return;
    }
    

    needToMove(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, unitWaypointBehavior: WaypointBehaviorBase | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(unitWaypointBehavior!.getMovementLogicAsString())), this, "needToMove"); if (JThrowable.pending !== null) return;
    }
    

    setRandomGeographicMapCellHistory(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" pathsList is null")), this, "setRandomGeographicMapCellHistory"); if (JThrowable.pending !== null) return;
    }
    

    setCurrentPathGeographicMapCellPosition(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, existingCurrentPathGeographicMapCellPosition: GeographicMapCellPosition | null, currentPathGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        if (existingCurrentPathGeographicMapCellPosition == null) {
            this.logUtil!.putF(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" currentPathGeographicMapCellPosition: ")).append(this.stringUtil!.toString1(currentPathGeographicMapCellPosition))), this, "setCurrentPathGeographicMapCellPosition"); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setNextUnvisitedPathGeographicMapCellPosition(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, existingNextUnvisitedPathGeographicMapCellPosition: GeographicMapCellPosition | null, nextUnvisitedPathGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        if (existingNextUnvisitedPathGeographicMapCellPosition != nextUnvisitedPathGeographicMapCellPosition) {
            this.logUtil!.putF(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(associatedAdvancedRTSGameLayer)!.getName())).append(" nextUnvisitedPathGeographicMapCellPosition: ")).append(this.stringUtil!.toString1(nextUnvisitedPathGeographicMapCellPosition))), this, "setNextUnvisitedPathGeographicMapCellPosition"); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

