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
// import javax.microedition.lcdui.Graphics
// import org.allbinary.game.input.form.RTSFormInput
// import org.allbinary.game.multiplayer.layer.MultiPlayerGameLayer
// import org.allbinary.animation.Animation
// import org.allbinary.animation.AnimationInterfaceFactoryInterface
// import org.allbinary.animation.IndexedAnimation
// import org.allbinary.animation.NullAnimationFactory
// import org.allbinary.animation.NullIndexedAnimationFactory
// import org.allbinary.animation.ProceduralAnimationInterfaceFactoryInterface
// import org.allbinary.animation.RotationAnimation
// import org.allbinary.animation.caption.CaptionAnimationHelperBase
// import org.allbinary.game.combat.destroy.DestroyedLayerProcessor
// import org.allbinary.game.health.Health
// import org.allbinary.game.identification.Group
// import org.allbinary.game.identification.GroupFactory
// import org.allbinary.game.input.GameInputInterface
// import org.allbinary.game.input.GameInputProcessor
// import org.allbinary.game.input.GameInputProcessorUtil
// import org.allbinary.game.input.GameKeyEventSourceInterface
// import org.allbinary.game.input.InputFactory
// import org.allbinary.game.input.form.NullRTSFormInputFactory
// import org.allbinary.game.layer.waypoint.Waypoint2LogHelper
// import org.allbinary.game.layer.waypoint.WaypointLogHelper
// import org.allbinary.game.layer.waypoint.WaypointRunnableLogHelper
// import org.allbinary.game.tick.TickableInterface
// import org.allbinary.game.tracking.TrackingEvent
// import org.allbinary.game.view.TileLayerPositionIntoViewPosition
// import org.allbinary.graphics.Rectangle
// import org.allbinary.graphics.RectangleFactory
// import org.allbinary.graphics.form.ScrollSelectionForm
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.time.TimeDelayHelper
// import org.allbinary.view.event.ViewPositionEventHandler
// import org.allbinary.game.multiplayer.layer.RemoteInfo
// import org.allbinary.logic.StdUtil
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.math.LayerDistanceUtil
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.BasicArrayList
// import org.allbinary.view.ViewPositionBase

@global export class RTSLayer extends MultiPlayerGameLayer implements TickableInterface, GameInputInterface, GameKeyEventSourceInterface, RTSInterface, PathFindingLayerInterface, GroupInterfaceCompositeInterface, DestroyableInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.RTSLayer";
    }
    static readonly id: i32 = 0;
    static readonly MAIN_INDEX: i32 = 0;
    static readonly SECONDARY_INDEX: i32 = 1;
    debug: bool = false;
    showMoreCaptionStates: bool = false;
    inputProcessorArray: StaticArray<GameInputProcessor | null> | null = null;
    rtsLayer2LogHelper: RTSLayer2LogHelper | null = null;
    waypointLogHelperP: WaypointLogHelper | null = null;
    waypoint2LogHelperP: Waypoint2LogHelper | null = null;
    waypointRunnableLogHelperP: WaypointRunnableLogHelper | null = null;
    rtsFormInput: RTSFormInput | null = null;
    verticleBuildAnimationInterface: IndexedAnimation | null = null;
    rangeAnimation: Animation | null = null;
    initRangeAnimation: Animation | null = null;
    sensorRangeAnimation: Animation | null = null;
    initSensorRangeAnimation: Animation | null = null;
    baseAnimationInterface: Animation | null = null;
    buildFrameTimeHelper: TimeDelayHelper | null = null;
    buildAnimationInterface: Animation | null = null;
    animationInterface: Animation | null = null;
    initAnimationInterface: IndexedAnimation | null = null;
    indexedButShouldBeRotationAnimationInterface: IndexedAnimation | null = null;
    emptyAnimationInterface: IndexedAnimation | null = null;
    destroyAnimationInterface: IndexedAnimation | null = null;
    fireTimeHelper: TimeDelayHelper | null = null;
    rootName: string | null = null;
    hashtable: ABHashtable | null = null;
    BUILD_VALUE: i32 = 0;
    geographicMapCellPositionAreaBase: GeographicMapCellPositionAreaBase | null = null;
    healthInterface: Health | null = null;
    level: i32 = 0;
    maxLevel: i32 = 0;
    hackVerticleBuild: i32 = 0;
    slightAngle: i32 = 0;
    percentCompleteP: i32 = 0;
    destroyed: bool = false;
    selected: bool = false;
    rtsLayerUtil: RTSLayerUtil | null = null;
    layerDistanceUtil: LayerDistanceUtil | null = null;

    jfields_RTSLayer(): void {
    this.debug = true;
    this.showMoreCaptionStates = this.debug;
    this.inputProcessorArray = new StaticArray<GameInputProcessor | null>(jnp<InputFactory | null>(InputFactory.getInstance()).MAX);
    this.rtsLayer2LogHelper = RTSLayer2LogHelper.getInstance();
    this.waypointLogHelperP = WaypointLogHelper.getInstance();
    this.waypoint2LogHelperP = Waypoint2LogHelper.getInstance();
    this.waypointRunnableLogHelperP = WaypointRunnableLogHelper.getInstance();
    
    
    
    
    
    
    
    this.buildFrameTimeHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(50);
    
    
    
    
    
    
    this.fireTimeHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(700);
    
    this.hashtable = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable();
    this.BUILD_VALUE = 63;
    
    this.healthInterface = Health.NULL_HEALTH;
    this.level = 1;
    this.maxLevel = 1;
    this.hackVerticleBuild = this.BUILD_VALUE;
    this.slightAngle = 0;
    this.percentCompleteP = 0;
    this.destroyed = false;
    this.selected = false;
    this.rtsLayerUtil = RTSLayerUtil.getInstance();
    this.layerDistanceUtil = LayerDistanceUtil.getInstance();
    }
    

    static createSimulatedInstance(remoteInfo: RemoteInfo | null): RTSLayer | null {
        if (JThrowable.pending !== null) return null;
        let nullAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null = NullAnimationFactory.getFactoryInstance(); if (JThrowable.pending !== null) return null;
        let nullIndexedAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null = NullIndexedAnimationFactory.getFactoryInstance(); if (JThrowable.pending !== null) return null;
        return new RTSLayer().jinit_RTSLayer_16(RemoteInfo.REMOTE_INFO, jnp<GroupFactory | null>(GroupFactory.getInstance()).NULL_GROUP_ARRAY, jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, Health.NULL_HEALTH, NullRTSFormInputFactory.getInstance(), nullAnimationInterfaceFactoryInterface, nullIndexedAnimationInterfaceFactoryInterface, nullAnimationInterfaceFactoryInterface, nullAnimationInterfaceFactoryInterface, nullIndexedAnimationInterfaceFactoryInterface, NullIndexedAnimationFactory.getFactoryInstance(), RectangleFactory.SINGLETON, 0, 0, new TileLayerPositionIntoViewPosition().jinit_TileLayerPositionIntoViewPosition_0());
    }
    

    jinit_RTSLayer_16(remoteInfo: RemoteInfo | null, groupInterface: StaticArray<Group | null> | null, rootName: string | null, name: string | null, healthInterface: Health | null, rtsFormInput: RTSFormInput | null, animationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, emptyAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, baseAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, buildAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, verticleBuildAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, proceduralAnimationInterfaceFactoryInterface: ProceduralAnimationInterfaceFactoryInterface | null, rectangle: Rectangle | null, x: i32, y: i32, viewPosition: ViewPositionBase | null): RTSLayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_MultiPlayerGameLayer_5(remoteInfo, groupInterface, name, rectangle, viewPosition);
        this.jfields_RTSLayer();
        this.initInputProcessors(); if (JThrowable.pending !== null) return this;
        this.rootName = rootName;
        this.healthInterface = healthInterface;
        this.rtsFormInput = rtsFormInput;
        this.setPosition(x, y, this.z); if (JThrowable.pending !== null) return this;
        { const jt = changetype<IndexedAnimation | null>(verticleBuildAnimationInterfaceFactoryInterface!.getInstance1(0)); if (JThrowable.pending !== null) return this; this.verticleBuildAnimationInterface = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = buildAnimationInterfaceFactoryInterface!.getInstance1(0); if (JThrowable.pending !== null) return this; this.buildAnimationInterface = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = baseAnimationInterfaceFactoryInterface!.getInstance1(0); if (JThrowable.pending !== null) return this; this.baseAnimationInterface = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<IndexedAnimation | null>(emptyAnimationInterfaceFactoryInterface!.getInstance1(0)); if (JThrowable.pending !== null) return this; this.emptyAnimationInterface = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<IndexedAnimation | null>(animationInterfaceFactoryInterface!.getInstance1(0)); if (JThrowable.pending !== null) return this; this.indexedButShouldBeRotationAnimationInterface = jt; }; if (JThrowable.pending !== null) return this;
        this.initAnimationInterface = this.indexedButShouldBeRotationAnimationInterface;
        { const jt = changetype<IndexedAnimation | null>(proceduralAnimationInterfaceFactoryInterface!.getInstanceAnimation(this.indexedButShouldBeRotationAnimationInterface)); if (JThrowable.pending !== null) return this; this.destroyAnimationInterface = jt; }; if (JThrowable.pending !== null) return this;
        let animation: Animation | null = jnp<NullAnimationFactory | null>(NullAnimationFactory.getFactoryInstance()).getInstance1(0); if (JThrowable.pending !== null) return this;
        this.rangeAnimation = animation;
        this.initRangeAnimation = animation;
        this.sensorRangeAnimation = animation;
        this.initSensorRangeAnimation = animation;
        this.animationInterface = this.initAnimationInterface;
        { const jt = new GeographicMapCellPositionArea().jinit_GeographicMapCellPositionArea_1(this); if (JThrowable.pending !== null) return this; this.geographicMapCellPositionAreaBase = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        super.setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(this.allBinaryGameLayerManagerP);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
        let tiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        let viewPosition2: TileLayerPositionIntoViewPosition | null = changetype<TileLayerPositionIntoViewPosition | null>(this.getViewPosition()); if (JThrowable.pending !== null) return;
        viewPosition2!.setTiledLayer(tiledLayer); if (JThrowable.pending !== null) return;
        this.updateWaypointBehavior(geographicMapInterface); if (JThrowable.pending !== null) return;
    }
    

    updateWaypointBehavior(geographicMapInterface: BasicGeographicMap | null): void {
        if (JThrowable.pending !== null) return;
        this.geographicMapCellPositionAreaBase!.update(geographicMapInterface); if (JThrowable.pending !== null) return;
    }
    

    construct(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        jnp<ViewPositionEventHandler | null>(ViewPositionEventHandler.getInstance()).addListener(changetype<AllBinaryLayer | null>(this)); if (JThrowable.pending !== null) return;
        this.animationInterface = this.buildAnimationInterface;
        this.hackVerticleBuild = 0;
    }
    

    select(): void {
        if (JThrowable.pending !== null) return;
        this.rangeAnimation = this.initRangeAnimation;
        this.sensorRangeAnimation = this.initSensorRangeAnimation;
        this.setSelected(true); if (JThrowable.pending !== null) return;
    }
    

    deselect(): void {
        if (JThrowable.pending !== null) return;
        let animation: Animation | null = jnp<NullAnimationFactory | null>(NullAnimationFactory.getFactoryInstance()).getInstance1(0); if (JThrowable.pending !== null) return;
        this.rangeAnimation = animation;
        this.sensorRangeAnimation = animation;
        this.setSelected(false); if (JThrowable.pending !== null) return;
    }
    

    setSelected(selected: bool): void {
        if (JThrowable.pending !== null) return;
        this.selected = selected;
    }
    

    isSelected(): bool {
        return this.selected;
    }
    

    getPercentComplete(): i32 {
        return this.percentCompleteP;
    }
    

    getScrollSelectionForm(): ScrollSelectionForm | null {
        if (JThrowable.pending !== null) return null;
        return ScrollSelectionForm.getNullScrollSelectionForm();
    }
    

    initInputProcessors(): void {
        if (JThrowable.pending !== null) return;
        GameInputProcessorUtil.init(this.inputProcessorArray); if (JThrowable.pending !== null) return;
    }
    

    processBuiltTick(allBinaryLayerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        this.animationInterface = this.indexedButShouldBeRotationAnimationInterface;
    }
    

    processTick(allBinaryLayerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        do {
            if (this.isCompleted()) { if (JThrowable.pending !== null) break;
                this.processBuiltTick(allBinaryLayerManager); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                this.build(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "processTick", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processInput(layerManager: AllBinaryLayerManager | null): void {
    }
    

    reload(): void {
    }
    

    onMovement(trackingEvent: TrackingEvent | null): void {
    }
    

    onMovementFound(trackingEvent: TrackingEvent | null): void {
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.paintFirst(graphics); if (JThrowable.pending !== null) return;
        let viewPosition: ViewPositionBase | null = this.getViewPosition(); if (JThrowable.pending !== null) return;
        let viewX: i32 = viewPosition!.getX(); if (JThrowable.pending !== null) return;
        let viewY: i32 = viewPosition!.getY(); if (JThrowable.pending !== null) return;
        jnp(this.getAnimationInterface()).paintXY(graphics, viewX, viewY); if (JThrowable.pending !== null) return;
    }
    

    damage(damage: i32, damageType: i32): void {
    }
    

    getSourceId(): i32 {
        return RTSLayer.id;
    }
    

    downgrade(): void {
        if (JThrowable.pending !== null) return;
        this.rtsLayerUtil!.downgrade(this); if (JThrowable.pending !== null) return;
    }
    

    upgrade(): void {
        if (JThrowable.pending !== null) return;
        this.rtsLayerUtil!.upgrade(this); if (JThrowable.pending !== null) return;
    }
    

    isCompleted(): bool {
        if (this.hackVerticleBuild < this.BUILD_VALUE) {
            return false;
        } else {
            return true;
        }
        return false;
    }
    

    build(): void {
        if (JThrowable.pending !== null) return;
        if (this.buildFrameTimeHelper!.isTimeTNT()) { if (JThrowable.pending !== null) return;
            this.animationInterface = this.buildAnimationInterface;
            this.verticleBuildAnimationInterface!.nextFrame(); if (JThrowable.pending !== null) return;
            this.hackVerticleBuild++;
        } if (JThrowable.pending !== null) return;
        { const jt = jidiv(<i32>(100 * this.hackVerticleBuild), <i32>(this.BUILD_VALUE)); if (JThrowable.pending !== null) return; this.percentCompleteP = jt; }; if (JThrowable.pending !== null) return;
        jnp(this.getHudPaintable()).updateInfo(); if (JThrowable.pending !== null) return;
    }
    

    isSelfUpgradeable(): bool {
        return true;
    }
    

    getCost(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.rtsLayerUtil!.getCost(this);
    }
    

    getDowngradeCost(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.rtsLayerUtil!.getDowngradeCost(this);
    }
    

    getUpgradeCost(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.rtsLayerUtil!.getUpgradeCost(this);
    }
    

    isUpgradeable(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.getLevel() < this.getMaxLevel()) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isDowngradeable(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.getLevel() > 1) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getLevel(): i32 {
        return this.level;
    }
    

    setLevel(level: i32): void {
        if (JThrowable.pending !== null) return;
        this.level = level;
    }
    

    getVerticleBuildAnimationInterface(): Animation | null {
        return this.verticleBuildAnimationInterface;
    }
    

    getAnimationInterface(): Animation | null {
        return this.animationInterface;
    }
    

    setAnimationInterface(animationInterface: Animation | null): void {
        if (JThrowable.pending !== null) return;
        this.animationInterface = animationInterface;
    }
    

    setTarget(targetGameLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let anotherTargetDistance: i32 = this.layerDistanceUtil!.getDistance(changetype<AllBinaryLayer | null>(this), changetype<AllBinaryLayer | null>(targetGameLayer)); if (JThrowable.pending !== null) return;
        let waypointBehaviorBase: WaypointBehaviorBase | null = this.getWaypointBehavior(); if (JThrowable.pending !== null) return;
        waypointBehaviorBase!.setTargetWithDistance(changetype<PathFindingLayerInterface | null>(targetGameLayer), anotherTargetDistance); if (JThrowable.pending !== null) return;
    }
    

    createHudPaintable(): SelectionHudPaintable | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getHudPaintable(): SelectionHudPaintable | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getMaxLevel(): i32 {
        return this.maxLevel;
    }
    

    setMaxLevel(maxLevel: i32): void {
        if (JThrowable.pending !== null) return;
        this.maxLevel = maxLevel;
    }
    

    getHealthInterface(): Health | null {
        return this.healthInterface;
    }
    

    setHealthInterface(healthInterface: Health | null): void {
        if (JThrowable.pending !== null) return;
        this.healthInterface = healthInterface;
    }
    

    getRTSFormInput(): RTSFormInput | null {
        return this.rtsFormInput;
    }
    

    isDestroyed(): bool {
        return this.destroyed;
    }
    

    setDestroyed(destroyed: bool): void {
        if (JThrowable.pending !== null) return;
        this.destroyed = destroyed;
        if (this.isDestroyed()) { if (JThrowable.pending !== null) return;
            jnp<BasicLayerProcessor | null>(DestroyedLayerProcessor.getInstance()).add(this); if (JThrowable.pending !== null) return;
            jnp<ViewPositionEventHandler | null>(ViewPositionEventHandler.getInstance()).removeListener(this); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getEndGeographicMapCellPositionList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        return this.geographicMapCellPositionAreaBase!.getOccupyingGeographicMapCellPositionList();
    }
    

    getGeographicMapCellPositionArea(): GeographicMapCellPositionAreaBase | null {
        return this.geographicMapCellPositionAreaBase;
    }
    

    shouldHandleStartSameAsEnd(): bool {
        return true;
    }
    

    handleCost(ownerLayer: PathFindingLayerInterface | null): void {
    }
    

    getWaypointBehavior(): WaypointBehaviorBase | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getParentLayer(): PathFindingLayerInterface | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getRTSLayer2LogHelper(): RTSLayer2LogHelper | null {
        return this.rtsLayer2LogHelper;
    }
    

    getWaypointLogHelper(): WaypointLogHelper | null {
        return this.waypointLogHelperP;
    }
    

    getWaypoint2LogHelper(): Waypoint2LogHelper | null {
        return this.waypoint2LogHelperP;
    }
    

    getWaypointRunnableLogHelper(): WaypointRunnableLogHelper | null {
        return this.waypointRunnableLogHelperP;
    }
    

    shouldAddWaypointFromBuilding(): bool {
        return false;
    }
    

    getCaptionAnimationHelper(): CaptionAnimationHelperBase | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    isShowMoreCaptionStates(): bool {
        return this.showMoreCaptionStates;
    }
    

    init(geographicMapCellHistory: GeographicMapCellHistory | null, geographicMapCellPositionBasicArrayList: BasicArrayList | null): void {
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
    

    getMoveOutOfBuildAreaPath(geographicMapCellPosition: GeographicMapCellPosition | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    setClosestGeographicMapCellHistory(pathsList: BasicArrayList | null): void {
    }
    

    teleportTo(geographicMapCellPosition: GeographicMapCellPosition | null): void {
    }
    

    setLoad(resource: i32): void {
    }
    

    getSurroundingGeographicMapCellPositionList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    trackTo(reason: string | null): void {
    }
    

    trackToDXY(dx: i32, dy: i32): void {
    }
    

    isWaypointListEmptyOrOnlyTargets(): bool {
        return false;
    }
    

    getTrackingEvent(): TrackingEvent | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    buildingChase(allbinaryLayer: AllBinaryLayer | null, cellPosition: GeographicMapCellPosition | null): bool {
        return false;
    }
    

    allStop(): void {
    }
    

    static getMinStaticType(): i32 {
        return 1;
    }
    

    static getMaxStaticType(): i32 {
        return 4;
    }
    

    static isRTSLayer(layerInterface: AllBinaryLayer | null): bool {
        if (JThrowable.pending !== null) return false;
        if (layerInterface!.getType() >= RTSLayer.getMinStaticType() && layerInterface!.getType() <= RTSLayer.getMaxStaticType()) { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    implmentsTickableInterface(): bool {
        return true;
    }
    

    implmentsGameInputInterface(): bool {
        return true;
    }
    

    getRootName(): string | null {
        return this.rootName;
    }
    

    getRotationAnimationInterface(): RotationAnimation | null {
        return changetype<RotationAnimation | null>(this.indexedButShouldBeRotationAnimationInterface);
    }
    

    setFrame(index: i32): void {
        if (JThrowable.pending !== null) return;
        jnp(this.getRotationAnimationInterface()).setFrame(index); if (JThrowable.pending !== null) return;
    }
    

    setRotationAnimationInterface(rotationAnimationInterface: RotationAnimation | null): void {
        if (JThrowable.pending !== null) return;
        this.indexedButShouldBeRotationAnimationInterface = rotationAnimationInterface;
    }
}

