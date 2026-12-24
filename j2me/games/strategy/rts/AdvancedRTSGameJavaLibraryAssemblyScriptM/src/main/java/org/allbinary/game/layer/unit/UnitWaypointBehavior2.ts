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
// import org.allbinary.J2MEUtil
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.layer.SteeringVisitor
// import org.allbinary.game.layer.AdvancedRTSGameLayer
// import org.allbinary.game.layer.MultipassWaypointPathRunnable
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.WaypointPathRunnable
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.game.layer.WaypointPathRunnableBase
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.game.layer.waypoint.WaypointBase
// import org.allbinary.game.tracking.TrackingEventHandler
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.math.LayerDistanceUtil
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory
// import org.allbinary.thread.PathFindingThreadPool
// import org.allbinary.thread.ThreadPool
// import org.allbinary.time.TimeDelayHelper

@global export class UnitWaypointBehavior2 extends UnitWaypointBehavior {

    jclassName(): string {
        return "org.allbinary.game.layer.unit.UnitWaypointBehavior2";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (UnitWaypointBehavior2.jclinitDone) return;
        const jsaved = JThrowable.take(); UnitWaypointBehavior2.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        UnitWaypointBehavior2.jclinitDone = true;
        UnitWaypointBehavior2.jclinit_runningWaypointPathList(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_runningWaypointPathList: BasicArrayList | null = null;
    static get runningWaypointPathList(): BasicArrayList | null {
        UnitWaypointBehavior2.jclinit();
        return UnitWaypointBehavior2.jv_runningWaypointPathList;
    }
    static set runningWaypointPathList(value: BasicArrayList | null) {
        UnitWaypointBehavior2.jclinit();
        UnitWaypointBehavior2.jv_runningWaypointPathList = value;
    }
    static jclinit_runningWaypointPathList(): void {
        UnitWaypointBehavior2.jv_runningWaypointPathList = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    @lazy static readonly TARGET_DISTANCE: string | null = "Target Distance";
    @lazy static readonly TARGET_LAYER: string | null = "Target Layer";
    logUtil: LogUtil | null = null;
    unitWaypointStrings_UnitWaypointBehavior2: UnitWaypointStrings | null = null;
    basicColorFactory: BasicColorFactory | null = null;
    layerDistanceUtil: LayerDistanceUtil | null = null;
    pathFindingThreadPool: ThreadPool | null = null;
    progressTimeDelayHelper: TimeDelayHelper | null = null;
    wanderPathsList: BasicArrayList | null = null;
    waypointPathRunnable: WaypointPathRunnableBase | null = null;
    sensorRange: i32 = 0;
    closeRange: i32 = 0;
    nextUnvisitedPathGeographicMapCellPosition: GeographicMapCellPosition | null = null;
    afterNextUnvisitedPathGeographicMapCellPosition: GeographicMapCellPosition | null = null;
    waitingOnTargetPath: bool = false;
    waitingOnWaypointPath: bool = false;
    targetWithoutCachedPathLayerInterface: CollidableDestroyableDamageableLayer | null = null;
    buildingSteeringVisitor: BuildingSteeringVisitor | null = null;

    jfields_UnitWaypointBehavior2(): void {
    this.logUtil = LogUtil.getInstance();
    this.unitWaypointStrings_UnitWaypointBehavior2 = UnitWaypointStrings.getInstance();
    this.basicColorFactory = BasicColorFactory.getInstance();
    this.layerDistanceUtil = LayerDistanceUtil.getInstance();
    this.pathFindingThreadPool = PathFindingThreadPool.getInstance();
    
    
    
    this.sensorRange = 0;
    this.closeRange = 0;
    this.nextUnvisitedPathGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    this.afterNextUnvisitedPathGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    this.waitingOnTargetPath = false;
    this.waitingOnWaypointPath = false;
    this.targetWithoutCachedPathLayerInterface = CollidableDestroyableDamageableLayer.getNullInstance();
    this.buildingSteeringVisitor = new BuildingSteeringVisitor().jwithOuter_BuildingSteeringVisitor(this).jinit_BuildingSteeringVisitor_0();
    }
    

    jinit_UnitWaypointBehavior2_2(ownerAdvancedRTSGameLayer: UnitLayer | null, fakeWaypoint: AdvancedRTSGameLayer | null): UnitWaypointBehavior2 {
        if (JThrowable.pending !== null) return this;
        super.jinit_UnitWaypointBehavior_2(ownerAdvancedRTSGameLayer, fakeWaypoint);
        this.jfields_UnitWaypointBehavior2();
        { const jt = new TimeDelayHelper().jinit_TimeDelayHelper_1(5000); if (JThrowable.pending !== null) return this; this.progressTimeDelayHelper = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return this; this.wanderPathsList = jt; }; if (JThrowable.pending !== null) return this;
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return this;
        { const jt = (J2MEUtil.isHTML() ? new MultipassWaypointPathRunnable().jinit_MultipassWaypointPathRunnable_0() : new WaypointPathRunnable().jinit_WaypointPathRunnable_0()); if (JThrowable.pending !== null) return this; this.waypointPathRunnable = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    initRange(weaponRange: i32): void {
        if (JThrowable.pending !== null) return;
        super.initRange(weaponRange); if (JThrowable.pending !== null) return;
        this.closeRange = weaponRange;
        this.sensorRange = weaponRange * 4;
        this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.initRange(this.associatedAdvancedRTSGameLayer, this.closeRange, this.sensorRange); if (JThrowable.pending !== null) return;
    }
    

    getNextUnvisitedPathGeographicMapCellPosition(): GeographicMapCellPosition | null {
        return this.nextUnvisitedPathGeographicMapCellPosition;
    }
    

    isRunning(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.waypointPathRunnable!.isRunning()) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    processTick(allBinaryLayerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        if (this.waypointPathRunnable!.isRunning()) { if (JThrowable.pending !== null) return;
            if (this.waypointPathsListP != UnitWaypointBehavior2.runningWaypointPathList) {
                this.waypointPathRunnable!.setRunning(false); if (JThrowable.pending !== null) return;
                if (this.waitingOnTargetPath) {
                    this.setTargetPath(); if (JThrowable.pending !== null) return;
                } else if (this.waitingOnWaypointPath) {
                    this.setWaypointPath(changetype<AdvancedRTSGameLayer | null>(this.waypointPathRunnable!.getTargetLayer())); if (JThrowable.pending !== null) return;
                } else {
                    { JThrowable.raise(new JException().jinit_JException_1("Should not happen")); return; }
                } if (JThrowable.pending !== null) return;
            } else {
                return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.processTargetList(); if (JThrowable.pending !== null) return;
        if (!this.waypointPathRunnable!.isRunning()) { if (JThrowable.pending !== null) return;
            this.processWaypoint(); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            return;
        } if (JThrowable.pending !== null) return;
        if (!this.waypointPathRunnable!.isRunning()) { if (JThrowable.pending !== null) return;
            this.processTargeting(); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            return;
        } if (JThrowable.pending !== null) return;
        if (!this.waypointPathRunnable!.isRunning()) { if (JThrowable.pending !== null) return;
            this.teleportIfNoProgress(); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            return;
        } if (JThrowable.pending !== null) return;
    }
    

    onEnemyMovement(layerInterface: AdvancedRTSGameLayer | null): void {
        if (JThrowable.pending !== null) return;
        let anotherTargetDistance: i32 = this.layerDistanceUtil!.getDistance(this.associatedAdvancedRTSGameLayer, layerInterface); if (JThrowable.pending !== null) return;
        if (layerInterface == this.currentTargetLayerInterfaceP) {
            this.setCurrentTargetDistance(anotherTargetDistance); if (JThrowable.pending !== null) return;
        } else {
            this.processPossibleTarget(layerInterface, anotherTargetDistance); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processPossibleTarget(layerInterface: AdvancedRTSGameLayer | null, anotherTargetDistance: i32): void {
        if (JThrowable.pending !== null) return;
        let isShorterThanCurrentTargetDistance: bool = this.getCurrentTargetDistance() > anotherTargetDistance; if (JThrowable.pending !== null) return;
        let isCurrentTargetDestroyed: bool = this.currentTargetLayerInterfaceP != CollidableDestroyableDamageableLayer.getNullInstance() && this.currentTargetLayerInterfaceP!.isDestroyed(); if (JThrowable.pending !== null) return;
        this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.processPossibleTarget(this.associatedAdvancedRTSGameLayer, this, layerInterface, anotherTargetDistance, isShorterThanCurrentTargetDistance, isCurrentTargetDestroyed); if (JThrowable.pending !== null) return;
        if (this.isWaypointListEmptyOrOnlyTargets() && this.isInSensorRange(layerInterface, anotherTargetDistance) && (isShorterThanCurrentTargetDistance || isCurrentTargetDestroyed)) { if (JThrowable.pending !== null) return;
            this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.processSetTarget(this.associatedAdvancedRTSGameLayer, this, layerInterface, anotherTargetDistance); if (JThrowable.pending !== null) return;
            this.setTarget_2(layerInterface, anotherTargetDistance); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return; if (this.isCloseRange(layerInterface, anotherTargetDistance) && (isShorterThanCurrentTargetDistance || isCurrentTargetDestroyed)) { if (JThrowable.pending !== null) return;
            this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.processPossibleTargetCloser(this.associatedAdvancedRTSGameLayer, this, layerInterface, anotherTargetDistance); if (JThrowable.pending !== null) return;
            this.setTarget_2(layerInterface, anotherTargetDistance); if (JThrowable.pending !== null) return;
        } } if (JThrowable.pending !== null) return;
    }
    

    teleportIfNoProgress(): void {
        if (JThrowable.pending !== null) return;
        if (this.isTrackingWaypoint() || jnp(this.associatedAdvancedRTSGameLayer!.getParentLayer()).isDestroyed()) { if (JThrowable.pending !== null) return;
            if (this.progressTimeDelayHelper!.isTimeTNT() && this.nextUnvisitedPathGeographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) { if (JThrowable.pending !== null) return;
                this.associatedAdvancedRTSGameLayer!.teleportTo(this.nextUnvisitedPathGeographicMapCellPosition); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            if (jnp(this.getCompleteTimeDelayHelper()).isTimeTNT()) { if (JThrowable.pending !== null) return;
                let geographicMapCellPosition: GeographicMapCellPosition | null = changetype<GeographicMapCellPosition | null>(jnp(this.currentGeographicMapCellHistoryP!.getTracked()).get(this.currentGeographicMapCellHistoryP!.getSize() - 1)); if (JThrowable.pending !== null) return;
                this.associatedAdvancedRTSGameLayer!.teleportTo(geographicMapCellPosition); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setTarget_2(layerInterface: AdvancedRTSGameLayer | null, anotherTargetDistance: i32): void {
        if (JThrowable.pending !== null) return;
        this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.setTarget(this.associatedAdvancedRTSGameLayer, this, layerInterface, anotherTargetDistance); if (JThrowable.pending !== null) return;
        jnp(this.associatedAdvancedRTSGameLayer!.getCaptionAnimationHelper()).update(this.unitWaypointStrings_UnitWaypointBehavior2!.TARGET, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).GREEN); if (JThrowable.pending !== null) return;
        this.associatedAdvancedRTSGameLayer!.setLoad(0); if (JThrowable.pending !== null) return;
        this.setCurrentTargetDistance(anotherTargetDistance); if (JThrowable.pending !== null) return;
        this.setCurrentTargetLayerInterface(layerInterface); if (JThrowable.pending !== null) return;
        this.setTrackingWaypoint(false); if (JThrowable.pending !== null) return;
        this.targetList!.clear(); if (JThrowable.pending !== null) return;
        if (!this.isCloseRange(layerInterface, anotherTargetDistance) && this.canInsertWaypoint(0, this.currentTargetLayerInterfaceP)) { if (JThrowable.pending !== null) return;
            let geographicMapCellPosition: GeographicMapCellPosition | null = this.associatedAdvancedRTSGameLayer!.getCurrentGeographicMapCellPosition(); if (JThrowable.pending !== null) return;
            let pathFindingLayerInterface: PathFindingLayerInterface | null = (changetype<PathFindingLayerInterface | null>(this.currentTargetLayerInterfaceP));
            let waypoint: WaypointBase | null = jnp(pathFindingLayerInterface!.getWaypointBehavior()).getWaypoint(); if (JThrowable.pending !== null) return;
            let list: BasicArrayList | null = waypoint!.getPathsListFromCacheOnly(geographicMapCellPosition); if (JThrowable.pending !== null) return;
            this.setWaypointPathsList(list); if (JThrowable.pending !== null) return;
            if (this.waypointPathsListP == null) {
                this.targetWithoutCachedPathLayerInterface = this.currentTargetLayerInterfaceP;
            } else if (this.waypointPathsListP!.size() != 0) { if (JThrowable.pending !== null) return;
                this.setTargetPath(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setTargetPath(): void {
        if (JThrowable.pending !== null) return;
        if (this.currentTargetLayerInterfaceP != CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return;
            if (this.currentTargetLayerInterfaceP!.isDestroyed()) { if (JThrowable.pending !== null) return;
                this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.setTargetPath(this.associatedAdvancedRTSGameLayer); if (JThrowable.pending !== null) return;
                jnp(this.associatedAdvancedRTSGameLayer!.getCaptionAnimationHelper()).update(this.unitWaypointStrings_UnitWaypointBehavior2!.KILL, this.basicColorFactory!.ORANGE); if (JThrowable.pending !== null) return;
                this.clearTarget(); if (JThrowable.pending !== null) return;
                return;
            } if (JThrowable.pending !== null) return;
            if (changetype<Object | null>(this.currentTargetLayerInterfaceP) == changetype<Object | null>(this.waypointPathRunnable!.getTargetLayer())) { if (JThrowable.pending !== null) return;
                this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.setTargetPathIgnoreNewPath(this.associatedAdvancedRTSGameLayer, this); if (JThrowable.pending !== null) return;
                this.insertWaypoint(0, this.currentTargetLayerInterfaceP); if (JThrowable.pending !== null) return;
                this.setRandomGeographicMapCellHistory(this.waypointPathsListP); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setGeographicMapCellHistoryPath(geographicMapCellPositionBasicArrayList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        this.setCurrentPathGeographicMapCellPosition(SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION); if (JThrowable.pending !== null) return;
        this.nextUnvisitedPathGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
        super.setGeographicMapCellHistoryPath(geographicMapCellPositionBasicArrayList); if (JThrowable.pending !== null) return;
    }
    

    processWaypoint(): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = this.targetList!.size(); if (JThrowable.pending !== null) return;
        if (size > 0) {
            let targetLayer: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(this.targetList!.get(0)); if (JThrowable.pending !== null) return;
            this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.processWaypoint(this.associatedAdvancedRTSGameLayer, this, targetLayer, size); if (JThrowable.pending !== null) return;
            if (targetLayer!.isDestroyed()) { if (JThrowable.pending !== null) return;
                jnp(this.associatedAdvancedRTSGameLayer!.getCaptionAnimationHelper()).update(this.unitWaypointStrings_UnitWaypointBehavior2!.WAYPOINT_DESTROYED_SHORT, this.basicColorFactory!.YELLOW); if (JThrowable.pending !== null) return;
                this.removeWaypoint(targetLayer, this.unitWaypointStrings_UnitWaypointBehavior2!.WAYPOINT_DESTROYED); if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                let geographicMapCellPosition: GeographicMapCellPosition | null = this.associatedAdvancedRTSGameLayer!.getCurrentGeographicMapCellPosition(); if (JThrowable.pending !== null) return;
                if (this.isTrackingWaypoint()) { if (JThrowable.pending !== null) return;
                    this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.processWaypointTracked(this.associatedAdvancedRTSGameLayer, this); if (JThrowable.pending !== null) return;
                    if (this.visitIfAtMidPoint(geographicMapCellPosition)) { if (JThrowable.pending !== null) return;
                        this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.processWaypointTrackedVisit(this.associatedAdvancedRTSGameLayer, geographicMapCellPosition); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                    if (this.currentGeographicMapCellHistoryP!.isAllVisited2() && this.currentTargetLayerInterfaceP != CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return;
                        let oldWaypointLayer: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(this.currentTargetLayerInterfaceP);
                        jnp<WaypointBase | null>(jnp<WaypointBehaviorBase | null>(oldWaypointLayer!.getWaypointBehavior()).getWaypoint()).visit(this.associatedAdvancedRTSGameLayer); if (JThrowable.pending !== null) return;
                        jnp(this.associatedAdvancedRTSGameLayer!.getCaptionAnimationHelper()).update(this.unitWaypointStrings_UnitWaypointBehavior2!.ALL_VISITED_SHORT, this.basicColorFactory!.GREEN); if (JThrowable.pending !== null) return;
                        this.removeWaypoint(changetype<AdvancedRTSGameLayer | null>(this.currentTargetLayerInterfaceP), this.unitWaypointStrings_UnitWaypointBehavior2!.ALL_VISITED); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } else { if (JThrowable.pending !== null) return; if (this.currentTargetLayerInterfaceP == null || this.waypointOverridesAttacking) {
                    let list: BasicArrayList | null = jnp<WaypointBase | null>(jnp<WaypointBehaviorBase | null>(targetLayer!.getWaypointBehavior()).getWaypoint()).getPathsListFromCacheOnly(geographicMapCellPosition); if (JThrowable.pending !== null) return;
                    this.setWaypointPathsList(list); if (JThrowable.pending !== null) return;
                    if (this.waypointPathsListP == null) {
                        this.waitingOnWaypointPath = true;
                        jnp(this.associatedAdvancedRTSGameLayer!.getCaptionAnimationHelper()).update(this.unitWaypointStrings_UnitWaypointBehavior2!.THINKING, this.basicColorFactory!.GREEN); if (JThrowable.pending !== null) return;
                        this.runWaypointPathTask(targetLayer); if (JThrowable.pending !== null) return;
                        return;
                    } if (JThrowable.pending !== null) return;
                    this.setWaypointPath(targetLayer); if (JThrowable.pending !== null) return;
                } } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    wander(): void {
        if (JThrowable.pending !== null) return;
        if (this.currentGeographicMapCellHistoryP!.isAllVisited2()) { if (JThrowable.pending !== null) return;
            this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.wander(this.associatedAdvancedRTSGameLayer); if (JThrowable.pending !== null) return;
            jnp(this.associatedAdvancedRTSGameLayer!.getCaptionAnimationHelper()).update(this.unitWaypointStrings_UnitWaypointBehavior2!.WANDERING, this.basicColorFactory!.RED); if (JThrowable.pending !== null) return;
            this.wanderPathsList!.clear(); if (JThrowable.pending !== null) return;
            this.wanderPathsList!.add(this.associatedAdvancedRTSGameLayer!.getSurroundingGeographicMapCellPositionList()); if (JThrowable.pending !== null) return;
            this.setRandomGeographicMapCellHistory(this.wanderPathsList); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.visitIfAtMidPoint(this.getCurrentPathGeographicMapCellPosition()); if (JThrowable.pending !== null) return;
        this.updateCurrentPathGeographicMapCellPosition(); if (JThrowable.pending !== null) return;
        this.associatedAdvancedRTSGameLayer!.trackTo(this.unitWaypointStrings_UnitWaypointBehavior2!.NEXT_PATH_NODE); if (JThrowable.pending !== null) return;
    }
    

    visitIfAtMidPoint(geographicMapCellPosition: GeographicMapCellPosition | null): bool {
        if (JThrowable.pending !== null) return false;
        let unitLayer: UnitLayer | null = this.associatedAdvancedRTSGameLayer;
        if (geographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION && this.nextUnvisitedPathGeographicMapCellPosition == geographicMapCellPosition) {
            let point: GPoint | null = geographicMapCellPosition!.getMidPoint(); if (JThrowable.pending !== null) return false;
            let afterNextPoint: GPoint | null = this.afterNextUnvisitedPathGeographicMapCellPosition!.getMidPoint(); if (JThrowable.pending !== null) return false;
            let beyondMidPoint: bool = true;
            if (geographicMapCellPosition!.getColumn() == this.afterNextUnvisitedPathGeographicMapCellPosition!.getColumn()) { if (JThrowable.pending !== null) return false;
            } else { if (JThrowable.pending !== null) return false; if (point!.getX() < afterNextPoint!.getX()) { if (JThrowable.pending !== null) return false;
                if (unitLayer!.getXP() + unitLayer!.getHalfWidth() < point!.getX()) { if (JThrowable.pending !== null) return false;
                    beyondMidPoint = false;
                } if (JThrowable.pending !== null) return false;
            } else { if (JThrowable.pending !== null) return false;
                if (unitLayer!.getXP() + unitLayer!.getHalfWidth() > point!.getX()) { if (JThrowable.pending !== null) return false;
                    beyondMidPoint = false;
                } if (JThrowable.pending !== null) return false;
            } } if (JThrowable.pending !== null) return false;
            if (geographicMapCellPosition!.getRow() == this.afterNextUnvisitedPathGeographicMapCellPosition!.getRow()) { if (JThrowable.pending !== null) return false;
            } else { if (JThrowable.pending !== null) return false; if (point!.getY() < afterNextPoint!.getY()) { if (JThrowable.pending !== null) return false;
                if (unitLayer!.getYP() + unitLayer!.getHalfHeight() < point!.getY()) { if (JThrowable.pending !== null) return false;
                    beyondMidPoint = false;
                } if (JThrowable.pending !== null) return false;
            } else { if (JThrowable.pending !== null) return false;
                if (unitLayer!.getYP() + unitLayer!.getHalfHeight() > point!.getY()) { if (JThrowable.pending !== null) return false;
                    beyondMidPoint = false;
                } if (JThrowable.pending !== null) return false;
            } } if (JThrowable.pending !== null) return false;
            if (beyondMidPoint) {
                return this.currentGeographicMapCellHistoryP!.visit(geographicMapCellPosition);
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    processTargetList(): void {
        if (JThrowable.pending !== null) return;
        { const jt = CollidableDestroyableDamageableLayer.getNullInstance(); if (JThrowable.pending !== null) return; this.targetWithoutCachedPathLayerInterface = jt; }; if (JThrowable.pending !== null) return;
        for (let index: i32 = jnp(this.getPossibleTargetList()).size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let layerInterface: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(jnp(this.getPossibleTargetList()).get(index)); if (JThrowable.pending !== null) return;
            if (layerInterface!.isDestroyed()) { if (JThrowable.pending !== null) return;
                jnp(this.getPossibleTargetList()).remove(layerInterface); if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                this.onEnemyMovement(layerInterface); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (this.targetWithoutCachedPathLayerInterface != CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return;
            this.waitingOnTargetPath = true;
            jnp(this.associatedAdvancedRTSGameLayer!.getCaptionAnimationHelper()).update(this.unitWaypointStrings_UnitWaypointBehavior2!.THINKING_ABOUT_TARGET, this.basicColorFactory!.GREEN); if (JThrowable.pending !== null) return;
            this.runWaypointPathTask(changetype<AdvancedRTSGameLayer | null>(this.currentTargetLayerInterfaceP)); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        jnp(this.getPossibleTargetList()).clear(); if (JThrowable.pending !== null) return;
    }
    

    processTargeting(): void {
        if (JThrowable.pending !== null) return;
        if (this.currentTargetLayerInterfaceP != CollidableDestroyableDamageableLayer.getNullInstance() && (this.isInSensorRange(this.currentTargetLayerInterfaceP, this.getCurrentTargetDistance()) || this.isTrackingWaypoint())) { if (JThrowable.pending !== null) return;
            if (this.currentTargetLayerInterfaceP!.isDestroyed()) { if (JThrowable.pending !== null) return;
                this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.targetDestroyed(this.associatedAdvancedRTSGameLayer); if (JThrowable.pending !== null) return;
                jnp(this.associatedAdvancedRTSGameLayer!.getCaptionAnimationHelper()).update(this.unitWaypointStrings_UnitWaypointBehavior2!.KILL, this.basicColorFactory!.ORANGE); if (JThrowable.pending !== null) return;
                this.clearTarget(); if (JThrowable.pending !== null) return;
                return;
            } if (JThrowable.pending !== null) return;
            let dx: i32 = 0;
            let dy: i32 = 0;
            if (this.isTrackingWaypoint()) { if (JThrowable.pending !== null) return;
                this.updateCurrentPathGeographicMapCellPosition(); if (JThrowable.pending !== null) return;
                let point: GPoint | null = this.nextUnvisitedPathGeographicMapCellPosition!.getMidPoint(); if (JThrowable.pending !== null) return;
                { const jt = this.associatedAdvancedRTSGameLayer!.getXP() + this.associatedAdvancedRTSGameLayer!.getHalfWidth() - point!.getX(); if (JThrowable.pending !== null) return; dx = jt; }; if (JThrowable.pending !== null) return;
                { const jt = this.associatedAdvancedRTSGameLayer!.getYP() + this.associatedAdvancedRTSGameLayer!.getHalfHeight() - point!.getY(); if (JThrowable.pending !== null) return; dy = jt; }; if (JThrowable.pending !== null) return;
                this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.processTargeting(this.associatedAdvancedRTSGameLayer, dx, dy); if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.processTargetingNonWayPoint(this.associatedAdvancedRTSGameLayer, dx, dy); if (JThrowable.pending !== null) return;
                { const jt = (this.associatedAdvancedRTSGameLayer!.getXP() + this.associatedAdvancedRTSGameLayer!.getHalfWidth()) - (this.currentTargetLayerInterfaceP!.getXP() + this.currentTargetLayerInterfaceP!.getHalfWidth()); if (JThrowable.pending !== null) return; dx = jt; }; if (JThrowable.pending !== null) return;
                { const jt = (this.associatedAdvancedRTSGameLayer!.getYP() + this.associatedAdvancedRTSGameLayer!.getHalfHeight()) - (this.currentTargetLayerInterfaceP!.getYP() + this.currentTargetLayerInterfaceP!.getHalfHeight()); if (JThrowable.pending !== null) return; dy = jt; }; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.associatedAdvancedRTSGameLayer!.trackToDXY(dx, dy); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            if (jnp(this.associatedAdvancedRTSGameLayer!.getParentLayer()).isDestroyed()) { if (JThrowable.pending !== null) return;
                this.wander(); if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                if (this.associatedAdvancedRTSGameLayer!.showMoreCaptionStates) {
                    jnp(this.associatedAdvancedRTSGameLayer!.getCaptionAnimationHelper()).update(this.unitWaypointStrings_UnitWaypointBehavior2!.STOP, this.basicColorFactory!.YELLOW); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
                this.associatedAdvancedRTSGameLayer!.allStop(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    updateCurrentPathGeographicMapCellPosition(): void {
        if (JThrowable.pending !== null) return;
        this.setLastPathGeographicMapCellPosition(this.getCurrentPathGeographicMapCellPosition()); if (JThrowable.pending !== null) return;
        this.setCurrentPathGeographicMapCellPosition(this.nextUnvisitedPathGeographicMapCellPosition); if (JThrowable.pending !== null) return;
        { const jt = this.currentGeographicMapCellHistoryP!.getFirstUnvisited(); if (JThrowable.pending !== null) return; this.nextUnvisitedPathGeographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return;
        { const jt = this.currentGeographicMapCellHistoryP!.getAfterIfNotLast(this.nextUnvisitedPathGeographicMapCellPosition); if (JThrowable.pending !== null) return; this.afterNextUnvisitedPathGeographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return;
        if (this.getCurrentPathGeographicMapCellPosition() != this.nextUnvisitedPathGeographicMapCellPosition) { if (JThrowable.pending !== null) return;
            this.progressTimeDelayHelper!.setStartTimeTNT(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setWaypointPath(waypointLayer: AdvancedRTSGameLayer | null): void {
        if (JThrowable.pending !== null) return;
        if (this.waypointPathsListP!.size() != 0) { if (JThrowable.pending !== null) return;
            this.setCurrentTargetLayerInterface(waypointLayer); if (JThrowable.pending !== null) return;
            let MAX: i32 = JInteger.MAX_VALUE;
            this.setCurrentTargetDistance(MAX); if (JThrowable.pending !== null) return;
            this.setRandomGeographicMapCellHistory(this.waypointPathsListP); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            jnp<WaypointBase | null>(jnp<WaypointBehaviorBase | null>(waypointLayer!.getWaypointBehavior()).getWaypoint()).visit(this.associatedAdvancedRTSGameLayer); if (JThrowable.pending !== null) return;
            jnp(this.associatedAdvancedRTSGameLayer!.getCaptionAnimationHelper()).update(this.unitWaypointStrings_UnitWaypointBehavior2!.ALREADY_THERE_SHORT, this.basicColorFactory!.YELLOW); if (JThrowable.pending !== null) return;
            this.removeWaypoint(waypointLayer, this.unitWaypointStrings_UnitWaypointBehavior2!.ALREADY_THERE); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    runWaypointPathTask(waypointLayer: AdvancedRTSGameLayer | null): void {
        if (JThrowable.pending !== null) return;
        this.setWaypointPathsList(UnitWaypointBehavior2.runningWaypointPathList); if (JThrowable.pending !== null) return;
        if (this.waypointPathRunnable!.isRunning()) { if (JThrowable.pending !== null) return;
            { JThrowable.raise(new JException().jinit_JException_1("Should never be running here")); return; }
        } if (JThrowable.pending !== null) return;
        this.waypointPathRunnable!.setRunning(true); if (JThrowable.pending !== null) return;
        this.waypointPathRunnable!.setUnitLayer(this.associatedAdvancedRTSGameLayer); if (JThrowable.pending !== null) return;
        this.waypointPathRunnable!.setTargetLayer(waypointLayer); if (JThrowable.pending !== null) return;
        this.pathFindingThreadPool!.runTask(this.waypointPathRunnable); if (JThrowable.pending !== null) return;
    }
    

    removeWaypoint(waypointLayer: RTSLayer | null, reason: string | null): void {
        if (JThrowable.pending !== null) return;
        this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.removeWaypoint(this.associatedAdvancedRTSGameLayer, this, changetype<PathFindingLayerInterface | null>(waypointLayer), reason); if (JThrowable.pending !== null) return;
        this.targetList!.remove(waypointLayer); if (JThrowable.pending !== null) return;
        this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.removeWaypointList(this.associatedAdvancedRTSGameLayer, this, this.targetList); if (JThrowable.pending !== null) return;
        if (this.currentTargetLayerInterfaceP == waypointLayer) {
            this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.removeWaypointClear(this.associatedAdvancedRTSGameLayer); if (JThrowable.pending !== null) return;
            this.clearTarget(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    clearTarget(): void {
        if (JThrowable.pending !== null) return;
        this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.clearTarget(this.associatedAdvancedRTSGameLayer); if (JThrowable.pending !== null) return;
        this.setCurrentTargetLayerInterface(CollidableDestroyableDamageableLayer.getNullInstance()); if (JThrowable.pending !== null) return;
        this.setTrackingWaypoint(false); if (JThrowable.pending !== null) return;
        let MAX: i32 = JInteger.MAX_VALUE;
        this.setCurrentTargetDistance(MAX); if (JThrowable.pending !== null) return;
        jnp<TrackingEventHandler | null>(TrackingEventHandler.getInstance()).fireEvent(this.associatedAdvancedRTSGameLayer!.getTrackingEvent()); if (JThrowable.pending !== null) return;
    }
    

    isWaypointListEmptyOrOnlyTargets(): bool {
        if (JThrowable.pending !== null) return false;
        let list: BasicArrayList | null = this.targetList;
        if (list!.size() == 0) { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        for (let index: i32 = list!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let layerInterface: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(list!.get(index)); if (JThrowable.pending !== null) return false;
            if (layerInterface!.isWaypointListEmptyOrOnlyTargets()) { if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return true;
    }
    

    isCloseRange(layerInterface: AdvancedRTSGameLayer | null, targetDistance: i32): bool {
        if (JThrowable.pending !== null) return false;
        return targetDistance < this.closeRange + layerInterface!.getHalfHeight();
    }
    

    isInSensorRange(layerInterface: CollidableDestroyableDamageableLayer | null, targetDistance: i32): bool {
        if (JThrowable.pending !== null) return false;
        return targetDistance < this.sensorRange + layerInterface!.getHalfHeight();
    }
    

    getCurrentTargetingStateString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        if (this.currentTargetLayerInterfaceP != CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return null;
            stringBuffer!.append(UnitWaypointBehavior2.TARGET_LAYER); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(this.currentTargetLayerInterfaceP!.getName()); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(" with "); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(UnitWaypointBehavior2.TARGET_DISTANCE); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return null;
            stringBuffer!.appendint(this.getCurrentTargetDistance()); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
    

    addWaypointFromUser(advancedRTSGameLayer: AdvancedRTSGameLayer | null): void {
        if (JThrowable.pending !== null) return;
        if (advancedRTSGameLayer!.isDestroyed()) { if (JThrowable.pending !== null) return;
            { JThrowable.raise(new JException().jinit_JException_1(jstr("Trying to add a dead: ") + jstr(advancedRTSGameLayer))); return; }
        } if (JThrowable.pending !== null) return;
        this.associatedAdvancedRTSGameLayer!.waypoint2LogHelperP!.addWaypointFromUser(this.associatedAdvancedRTSGameLayer, advancedRTSGameLayer); if (JThrowable.pending !== null) return;
        this.targetList!.clear(); if (JThrowable.pending !== null) return;
        this.targetList!.add(advancedRTSGameLayer); if (JThrowable.pending !== null) return;
        this.clearTarget(); if (JThrowable.pending !== null) return;
    }
    

    addBuildingChase(allbinaryLayer: AllBinaryLayer | null, cellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        if (!jnp(this.buildingSteeringVisitor!.getList()).contains(allbinaryLayer)) { if (JThrowable.pending !== null) return;
            jnp(this.buildingSteeringVisitor!.getList()).add(allbinaryLayer); if (JThrowable.pending !== null) return;
            jnp<BasicArrayList | null>(this.buildingSteeringVisitor!.getPositionList()).add(cellPosition); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (!jnp(this.getSteeringVisitorList()).contains(this.buildingSteeringVisitor)) { if (JThrowable.pending !== null) return;
            jnp(this.getSteeringVisitorList()).add(this.buildingSteeringVisitor); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    buildingChase(allbinaryLayer: AllBinaryLayer | null, cellPosition: GeographicMapCellPosition | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.associatedAdvancedRTSGameLayer!.buildingChase(allbinaryLayer, cellPosition);
    }
}

@global export class BuildingSteeringVisitor extends SteeringVisitor {

    jclassName(): string {
        return "org.allbinary.game.layer.unit.BuildingSteeringVisitor";
    }
    jouter_BuildingSteeringVisitor: UnitWaypointBehavior2 | null = null;
    jwithOuter_BuildingSteeringVisitor(outer: UnitWaypointBehavior2 | null): BuildingSteeringVisitor {
        this.jouter_BuildingSteeringVisitor = outer;
        return this;
    }
    positionList: BasicArrayList | null = null;

    jfields_BuildingSteeringVisitor(): void {
        this.positionList = new BasicArrayListD().jinit_BasicArrayListD_0();
    }

    jinit_BuildingSteeringVisitor_0(): BuildingSteeringVisitor {
        super.jinit_SteeringVisitor_0();
        this.jfields_BuildingSteeringVisitor();
        return this;
    }
        

        visit_1_Object(anyType: Object | null): Object | null {
            if (JThrowable.pending !== null) return null;
            let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return null;
            do {
                if (jnn(this.getList()).size() > 0) { if (JThrowable.pending !== null) break;
                    let allbinaryLayer: AllBinaryLayer | null = changetype<AllBinaryLayer | null>(jnn(this.getList()).get(0)); if (JThrowable.pending !== null) break;
                    let cellPosition: GeographicMapCellPosition | null = changetype<GeographicMapCellPosition | null>(jnn(this.getPositionList()).get(0)); if (JThrowable.pending !== null) break;
                    let clear: bool = this.jouter_BuildingSteeringVisitor!.buildingChase(allbinaryLayer, cellPosition); if (JThrowable.pending !== null) break;
                    if (clear) {
                        jnn(this.getList()).clear(); if (JThrowable.pending !== null) break;
                        jnn(this.positionList).clear(); if (JThrowable.pending !== null) break;
                        { const jrv = jnn(NullUtil.getInstance()).NULL_OBJECT; if (JThrowable.pending !== null) break; return jrv; }
                    } if (JThrowable.pending !== null) break;
                    { const jrv = jnn(BooleanFactory.getInstance()).FALSE; if (JThrowable.pending !== null) break; return jrv; }
                } if (JThrowable.pending !== null) break;
                { const jrv = jnn(NullUtil.getInstance()).NULL_OBJECT; if (JThrowable.pending !== null) break; return jrv; }
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
                logUtil!.put(commonStrings!.EXCEPTION, this, "visit", e); if (JThrowable.pending !== null) return null;
                return jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
            } if (JThrowable.pending !== null) return null;
            return null;
        }
        

        getPositionList(): BasicArrayList | null {
            return this.positionList;
        }
}

