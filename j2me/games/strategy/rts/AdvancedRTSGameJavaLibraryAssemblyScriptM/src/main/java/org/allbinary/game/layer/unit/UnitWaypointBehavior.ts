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
// package org.allbinary.game.layer.unit
// import org.allbinary.game.input.form.PrimaryWaypointHelper
// import org.allbinary.game.layer.AdvancedRTSGameLayer
// import org.allbinary.game.layer.RTSLayerEvent
// import org.allbinary.game.layer.SensorAction
// import org.allbinary.game.layer.SensorActionFactory
// import org.allbinary.game.layer.WaypointBehaviorBase
// import org.allbinary.game.layer.building.BuildingLayer
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.game.layer.waypoint.event.WaypointEventListenerInterface
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory
// import org.allbinary.string.CommonSeps
// import org.allbinary.time.TimeDelayHelper
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.util.BasicArrayListUtil

@global export class UnitWaypointBehavior extends WaypointBehaviorBase implements WaypointEventListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.unit.UnitWaypointBehavior";
    }
    commonSeps: CommonSeps | null = null;
    unitWaypointStrings: UnitWaypointStrings | null = null;
    longWeaponRange: i32 = 0;
    sensorAction: SensorAction | null = null;
    completeTimeDelayHelper: TimeDelayHelper | null = null;
    currentGeographicMapCellHistoryP: GeographicMapCellHistory | null = null;
    lastPathGeographicMapCellPosition: GeographicMapCellPosition | null = null;
    currentPathGeographicMapCellPosition: GeographicMapCellPosition | null = null;
    FAKE_WAYPOINT_LAYER: CollidableDestroyableDamageableLayer | null = null;
    targetList: BasicArrayList | null = null;
    possibleTargetList: BasicArrayList | null = null;
    associatedAdvancedRTSGameLayer: UnitLayer | null = null;
    moving: bool = false;
    movingFromStopped: bool = false;
    waypointPathsListP: BasicArrayList | null = null;
    currentTargetDistance: i32 = 0;
    currentTargetLayerInterfaceP: CollidableDestroyableDamageableLayer | null = null;
    trackingWaypoint: bool = false;
    repeatedToLong: TimeDelayHelper | null = null;

    jfields_UnitWaypointBehavior(): void {
    this.commonSeps = CommonSeps.getInstance();
    this.unitWaypointStrings = UnitWaypointStrings.getInstance();
    this.longWeaponRange = 0;
    this.sensorAction = jnp<SensorActionFactory | null>(SensorActionFactory.getInstance()).ATTACK;
    
    
    this.lastPathGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    this.currentPathGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    
    
    
    
    this.moving = false;
    this.movingFromStopped = false;
    this.waypointPathsListP = jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance();
    this.currentTargetDistance = JInteger.MAX_VALUE;
    this.currentTargetLayerInterfaceP = CollidableDestroyableDamageableLayer.getNullInstance();
    this.trackingWaypoint = false;
    this.repeatedToLong = new TimeDelayHelper().jinit_TimeDelayHelper_1(22000);
    }
    

    jinit_UnitWaypointBehavior_2(associatedAdvancedRTSGameLayer: UnitLayer | null, fakeWaypoint: CollidableDestroyableDamageableLayer | null): UnitWaypointBehavior {
        if (JThrowable.pending !== null) return this;
        super.jinit_WaypointBehaviorBase_0();
        this.jfields_UnitWaypointBehavior();
        this.associatedAdvancedRTSGameLayer = associatedAdvancedRTSGameLayer;
        { const jt = new TimeDelayHelper().jinit_TimeDelayHelper_1(30000); if (JThrowable.pending !== null) return this; this.completeTimeDelayHelper = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return this; this.targetList = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return this; this.possibleTargetList = jt; }; if (JThrowable.pending !== null) return this;
        this.setWaypointPathsList(jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance()); if (JThrowable.pending !== null) return this;
        { const jt = new GeographicMapCellHistory().jinit_GeographicMapCellHistory_0(); if (JThrowable.pending !== null) return this; this.currentGeographicMapCellHistoryP = jt; }; if (JThrowable.pending !== null) return this;
        this.FAKE_WAYPOINT_LAYER = fakeWaypoint;
        return this;
    }
    

    initRange(weaponRange: i32): void {
        if (JThrowable.pending !== null) return;
        this.longWeaponRange = weaponRange / 2; if (JThrowable.pending !== null) return;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log(jnp<EventStrings | null>(EventStrings.getInstance()).PERFORMANCE_MESSAGE, this); if (JThrowable.pending !== null) return;
    }
    

    onWaypointEvent(event: RTSLayerEvent | null): void {
        if (JThrowable.pending !== null) return;
        let advancedRTSGameLayer: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(event!.getRtsLayer()); if (JThrowable.pending !== null) return;
        this.associatedAdvancedRTSGameLayer!.waypointLogHelperP!.onWaypointEvent(this.associatedAdvancedRTSGameLayer, advancedRTSGameLayer); if (JThrowable.pending !== null) return;
        if (this.associatedAdvancedRTSGameLayer!.isSelected()) { if (JThrowable.pending !== null) return;
            this.addWaypointFromUser(advancedRTSGameLayer); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return; if (advancedRTSGameLayer!.shouldAddWaypointFromBuilding()) { if (JThrowable.pending !== null) return;
            this.addWaypointFromBuilding(advancedRTSGameLayer); if (JThrowable.pending !== null) return;
        } } if (JThrowable.pending !== null) return;
    }
    

    addWaypointFromUser(advancedRTSGameLayer: AdvancedRTSGameLayer | null): void {
    }
    

    addWaypointFromBuilding(advancedRTSGameLayer: AdvancedRTSGameLayer | null): void {
        if (JThrowable.pending !== null) return;
        if (changetype<Object | null>(advancedRTSGameLayer) == changetype<Object | null>(jnp<PrimaryWaypointHelper | null>(PrimaryWaypointHelper.getInstance()).getWaypointLayer()) || advancedRTSGameLayer!.getParentLayer() == this.associatedAdvancedRTSGameLayer!.getParentLayer()) { if (JThrowable.pending !== null) return;
            if (!this.targetList!.contains(advancedRTSGameLayer)) { if (JThrowable.pending !== null) return;
                this.associatedAdvancedRTSGameLayer!.waypointLogHelperP!.addWaypointFromBuilding(this.associatedAdvancedRTSGameLayer, advancedRTSGameLayer); if (JThrowable.pending !== null) return;
                if (advancedRTSGameLayer!.isDestroyed()) { if (JThrowable.pending !== null) return;
                    { JThrowable.raise(new JException().jinit_JException_1(jstr("Trying to add a dead: ") + jstr(advancedRTSGameLayer))); return; }
                } if (JThrowable.pending !== null) return;
                this.targetList!.add(advancedRTSGameLayer); if (JThrowable.pending !== null) return;
                this.associatedAdvancedRTSGameLayer!.waypointLogHelperP!.addWaypointFromBuildingList(this.associatedAdvancedRTSGameLayer, advancedRTSGameLayer, this.targetList); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    isWaypointListEmptyOrOnlyTargets(): bool {
        return false;
    }
    

    insertWaypoint(index: i32, rtsLayer: CollidableDestroyableDamageableLayer | null): bool {
        if (JThrowable.pending !== null) return false;
        if (this.canInsertWaypoint(index, rtsLayer)) { if (JThrowable.pending !== null) return false;
            this.associatedAdvancedRTSGameLayer!.waypointLogHelperP!.insertWaypoint(this.associatedAdvancedRTSGameLayer, index, rtsLayer, this.getName()); if (JThrowable.pending !== null) return false;
            if (rtsLayer!.isDestroyed()) { if (JThrowable.pending !== null) return false;
                { JThrowable.raise(new JException().jinit_JException_1(jstr("Trying to add a dead: ") + jstr(rtsLayer))); return false; }
            } if (JThrowable.pending !== null) return false;
            this.targetList!.addAt(index, rtsLayer); if (JThrowable.pending !== null) return false;
            this.associatedAdvancedRTSGameLayer!.waypointLogHelperP!.insertWaypointList(this.associatedAdvancedRTSGameLayer, index, rtsLayer, this.getName(), this.targetList); if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    move(): void {
        if (JThrowable.pending !== null) return;
        if (this.isMoving()) { if (JThrowable.pending !== null) return;
            this.setMovingFromStopped(false); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            this.setMovingFromStopped(true); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.setMoving(false); if (JThrowable.pending !== null) return;
    }
    

    setRandomGeographicMapCellHistory(pathsList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = pathsList!.size(); if (JThrowable.pending !== null) return;
        this.associatedAdvancedRTSGameLayer!.waypointLogHelperP!.setRandomGeographicMapCellHistoryList(this.associatedAdvancedRTSGameLayer, pathsList); if (JThrowable.pending !== null) return;
        if (size > 0) {
            let geographicMapCellPositionBasicArrayList: BasicArrayList | null = changetype<BasicArrayList | null>(jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getRandom(pathsList)); if (JThrowable.pending !== null) return;
            this.setGeographicMapCellHistoryPath(geographicMapCellPositionBasicArrayList); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setGeographicMapCellHistoryPath(geographicMapCellPositionBasicArrayList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        this.lastPathGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
        if (this.associatedAdvancedRTSGameLayer!.showMoreCaptionStates) {
            jnp<CaptionAnimationHelperBase | null>(this.associatedAdvancedRTSGameLayer!.getCaptionAnimationHelper()).update(this.unitWaypointStrings!.PATHING, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).GREEN); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.currentGeographicMapCellHistoryP!.init(); if (JThrowable.pending !== null) return;
        this.associatedAdvancedRTSGameLayer!.init(this.currentGeographicMapCellHistoryP, geographicMapCellPositionBasicArrayList); if (JThrowable.pending !== null) return;
        this.setTrackingWaypoint(true); if (JThrowable.pending !== null) return;
        jnp(this.getCompleteTimeDelayHelper()).setStartTimeTNT(); if (JThrowable.pending !== null) return;
    }
    

    canInsertWaypoint(index: i32, rtsLayer: CollidableDestroyableDamageableLayer | null): bool {
        if (JThrowable.pending !== null) return false;
        if (this.targetList!.size() > 4) { if (JThrowable.pending !== null) return false;
        } else { if (JThrowable.pending !== null) return false; if (this.targetList!.contains(rtsLayer)) { if (JThrowable.pending !== null) return false;
        } else { if (JThrowable.pending !== null) return false;
            return true;
        } } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    addBuildingChase(allbinaryLayer: AllBinaryLayer | null, cellPosition: GeographicMapCellPosition | null): void {
    }
    

    moveAwayFromBuilding(buildingLayer: BuildingLayer | null): void {
        if (JThrowable.pending !== null) return;
        let geographicMapCellPosition: GeographicMapCellPosition | null = this.associatedAdvancedRTSGameLayer!.getCurrentGeographicMapCellPosition(); if (JThrowable.pending !== null) return;
        let list: BasicArrayList | null = buildingLayer!.geographicMapCellPositionAreaBase!.getOccupyingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return;
        if (list!.contains(geographicMapCellPosition)) { if (JThrowable.pending !== null) return;
            if (this.insertWaypoint(0, this.FAKE_WAYPOINT_LAYER)) { if (JThrowable.pending !== null) return;
                this.associatedAdvancedRTSGameLayer!.waypointLogHelperP!.moveAwayFromBuilding(this.associatedAdvancedRTSGameLayer); if (JThrowable.pending !== null) return;
                this.setCurrentTargetLayerInterface(changetype<CollidableDestroyableDamageableLayer | null>(this.FAKE_WAYPOINT_LAYER)); if (JThrowable.pending !== null) return;
                let pathsList: BasicArrayList | null = buildingLayer!.getMoveOutOfBuildAreaPath(geographicMapCellPosition); if (JThrowable.pending !== null) return;
                this.associatedAdvancedRTSGameLayer!.setClosestGeographicMapCellHistory(pathsList); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    needToMove(): bool {
        if (JThrowable.pending !== null) return false;
        this.associatedAdvancedRTSGameLayer!.waypointLogHelperP!.needToMove(this.associatedAdvancedRTSGameLayer, this); if (JThrowable.pending !== null) return false;
        if (this.isTrackingWaypoint() || this.sensorAction == jnp<SensorActionFactory | null>(SensorActionFactory.getInstance()).EVADE || (this.currentTargetLayerInterfaceP != CollidableDestroyableDamageableLayer.getNullInstance() && this.getCurrentTargetDistance() >= this.longWeaponRange + this.currentTargetLayerInterfaceP!.getHalfHeight())) { if (JThrowable.pending !== null) return false;
            this.repeatedToLong!.setStartTimeTNT(); if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        if (this.repeatedToLong!.isTimeTNT()) { if (JThrowable.pending !== null) return false;
            let message: string | null = jstr("Repeating too long: ") + jstr(this.getMovementLogicAsString()); if (JThrowable.pending !== null) return false;
            ForcedLogUtil.log(message, this.associatedAdvancedRTSGameLayer); if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getMovementLogicAsString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append("isTrackingWaypoint: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendboolean(this.isTrackingWaypoint()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" sensorAction: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(this.sensorAction!.name); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" getCurrentTargetLayerInterface: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(this.currentTargetLayerInterfaceP)); if (JThrowable.pending !== null) return null;
        if (this.currentTargetLayerInterfaceP != CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return null;
            stringBuffer!.append(" Target Range: "); if (JThrowable.pending !== null) return null;
            stringBuffer!.appendint(this.getCurrentTargetDistance()); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(" >= "); if (JThrowable.pending !== null) return null;
            stringBuffer!.appendint(this.longWeaponRange + this.currentTargetLayerInterfaceP!.getHalfHeight()); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
    

    isMovingFromStopped(): bool {
        return this.movingFromStopped;
    }
    

    setMovingFromStopped(movingFromStopped: bool): void {
        if (JThrowable.pending !== null) return;
        this.movingFromStopped = movingFromStopped;
    }
    

    setWaypointPathsList(waypointPathsList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        this.waypointPathsListP = waypointPathsList;
    }
    

    getWaypointPathsList(): BasicArrayList | null {
        return this.waypointPathsListP;
    }
    

    isMoving(): bool {
        return this.moving;
    }
    

    setMoving(moving: bool): void {
        if (JThrowable.pending !== null) return;
        this.moving = moving;
    }
    

    isTrackingWaypoint(): bool {
        return this.trackingWaypoint;
    }
    

    getPossibleTargetList(): BasicArrayList | null {
        return this.possibleTargetList;
    }
    

    setLastPathGeographicMapCellPosition(lastPathGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        this.lastPathGeographicMapCellPosition = lastPathGeographicMapCellPosition;
    }
    

    getLastPathGeographicMapCellPosition(): GeographicMapCellPosition | null {
        return this.lastPathGeographicMapCellPosition;
    }
    

    setCurrentPathGeographicMapCellPosition(currentPathGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        this.currentPathGeographicMapCellPosition = currentPathGeographicMapCellPosition;
    }
    

    getCurrentPathGeographicMapCellPosition(): GeographicMapCellPosition | null {
        return this.currentPathGeographicMapCellPosition;
    }
    

    setSensorAction(sensorAction: SensorAction | null): void {
        if (JThrowable.pending !== null) return;
        this.sensorAction = sensorAction;
    }
    

    getSensorAction(): SensorAction | null {
        return this.sensorAction;
    }
    

    setCurrentTargetLayerInterface(currentTargetLayerInterface: CollidableDestroyableDamageableLayer | null): void {
        if (JThrowable.pending !== null) return;
        this.currentTargetLayerInterfaceP = currentTargetLayerInterface;
    }
    

    getCurrentTargetLayerInterface(): CollidableDestroyableDamageableLayer | null {
        return this.currentTargetLayerInterfaceP;
    }
    

    setCurrentTargetDistance(currentTargetDistance: i32): void {
        if (JThrowable.pending !== null) return;
        this.currentTargetDistance = currentTargetDistance;
    }
    

    getCurrentTargetDistance(): i32 {
        return this.currentTargetDistance;
    }
    

    getCompleteTimeDelayHelper(): TimeDelayHelper | null {
        return this.completeTimeDelayHelper;
    }
    

    getCurrentGeographicMapCellHistory(): GeographicMapCellHistory | null {
        return this.currentGeographicMapCellHistoryP;
    }
    

    setTrackingWaypoint(trackingWaypoint: bool): void {
        if (JThrowable.pending !== null) return;
        this.trackingWaypoint = trackingWaypoint;
    }
}

