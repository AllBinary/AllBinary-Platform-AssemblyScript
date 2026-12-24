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
// import javax.microedition.lcdui.Canvas
// import javax.microedition.lcdui.Graphics
// import org.allbinary.J2MEUtil
// import org.allbinary.ag.weapon.media.audio.ExplosionBasicSound
// import org.allbinary.animation.Animation
// import org.allbinary.animation.AnimationInterfaceFactoryInterface
// import org.allbinary.animation.FeaturedAnimationInterfaceFactoryInterfaceFactory
// import org.allbinary.animation.IndexedAnimation
// import org.allbinary.animation.NullAnimationFactory
// import org.allbinary.animation.NullIndexedAnimationFactory
// import org.allbinary.animation.ProceduralAnimationInterfaceFactoryInterface
// import org.allbinary.animation.RotationAnimation
// import org.allbinary.animation.caption.CaptionAnimationHelper
// import org.allbinary.animation.caption.CaptionAnimationHelperBase
// import org.allbinary.animation.vector.AdjustedCircleAnimation
// import org.allbinary.direction.Direction
// import org.allbinary.game.combat.damage.DamageFloaters
// import org.allbinary.game.combat.damage.PtsDamageFloaters
// import org.allbinary.game.combat.weapon.WeaponProperties
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.GameFeatureFactory
// import org.allbinary.game.graphics.hud.BasicHudFactory
// import org.allbinary.game.health.Health
// import org.allbinary.game.health.HealthBar
// import org.allbinary.game.health.HealthBarTwodAnimation
// import org.allbinary.game.identification.Group
// import org.allbinary.game.identification.GroupCommonFactory
// import org.allbinary.game.input.event.GameKeyEvent
// import org.allbinary.game.input.event.GameKeyEventFactory
// import org.allbinary.game.input.event.GameKeyEventUtil
// import org.allbinary.game.input.form.VisibleCellPositionsSingleton
// import org.allbinary.game.input.form.WaypointRTSFormInput
// import org.allbinary.game.layer.AdvancedRTSGameLayer
// import org.allbinary.game.layer.AdvancedRTSProperties
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.game.layer.LayerCaptionResources
// import org.allbinary.game.layer.LinePathRelativeAnimation
// import org.allbinary.game.layer.PathAnimation
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.game.layer.RTSLayer2LogHelper
// import org.allbinary.game.layer.RTSLayer2SelectedLogHelper
// import org.allbinary.game.layer.RTSLayerEvent
// import org.allbinary.game.layer.RTSLayerHudPaintable
// import org.allbinary.game.layer.RTSLayerLogHelper
// import org.allbinary.game.layer.RTSLayerSelectedLogHelper
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.game.layer.SelectionHudPaintable
// import org.allbinary.game.layer.SensorActionFactory
// import org.allbinary.game.layer.SteeringVisitor
// import org.allbinary.game.layer.TiledLayerUtil
// import org.allbinary.game.layer.VehicleFrictionProperties
// import org.allbinary.game.layer.VehicleProperties
// import org.allbinary.game.layer.WaypointBehaviorBase
// import org.allbinary.game.layer.building.BuildingLayer
// import org.allbinary.game.layer.building.event.BuildingEventHandler
// import org.allbinary.game.layer.building.event.BuildingEventListenerInterface
// import org.allbinary.game.layer.capital.event.CapitalEvent
// import org.allbinary.game.layer.capital.event.CapitalEventHandlerFactory
// import org.allbinary.game.layer.geographic.map.LayerPartialCellPositionsUtil
// import org.allbinary.game.layer.special.SpecialDownGameInputProcessor
// import org.allbinary.game.layer.special.SpecialFireGameInputProcessor
// import org.allbinary.game.layer.special.SpecialLeftGameInputProcessor
// import org.allbinary.game.layer.special.SpecialRightGameInputProcessor
// import org.allbinary.game.layer.special.SpecialUpGameInputProcessor
// import org.allbinary.game.layer.waypoint.MultipassNoCacheWaypoint
// import org.allbinary.game.layer.waypoint.NoCacheWaypoint
// import org.allbinary.game.layer.waypoint.WaypointBase
// import org.allbinary.game.layer.waypoint.event.WaypointEventHandlerFactory
// import org.allbinary.game.multiplayer.layer.RemoteInfo
// import org.allbinary.game.part.weapon.BasicWeaponPart
// import org.allbinary.game.part.weapon.SalvoInterface
// import org.allbinary.game.physics.velocity.VelocityProperties
// import org.allbinary.game.tracking.TrackingEvent
// import org.allbinary.game.tracking.TrackingEventHandler
// import org.allbinary.game.tracking.TrackingEventListenerInterface
// import org.allbinary.graphics.CellPositionFactory
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.Rectangle
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.paint.NullPaintable
// import org.allbinary.graphics.paint.Paintable
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.layer.Layer
// import org.allbinary.layer.LayerInterfaceFactoryInterface
// import org.allbinary.logic.StdUtil
// import org.allbinary.logic.math.BasicDecimal
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.math.AngleFactory
// import org.allbinary.math.AngleInfo
// import org.allbinary.math.FrameUtil
// import org.allbinary.math.LayerDistanceUtil
// import org.allbinary.math.NamedAngle
// import org.allbinary.media.audio.AttackSound
// import org.allbinary.media.audio.SecondaryPlayerQueueFactory
// import org.allbinary.media.audio.Sound
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.BasicGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.drop.DropCellPositionHistory
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMap
// import org.allbinary.string.CommonPhoneStrings
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.util.BasicArrayListS
// import org.allbinary.view.ViewPositionBase

@global export class UnitLayer extends AdvancedRTSGameLayer implements BuildingEventListenerInterface, TrackingEventListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.unit.UnitLayer";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (UnitLayer.jclinitDone) return;
        const jsaved = JThrowable.take(); UnitLayer.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        UnitLayer.jclinitDone = true;
        UnitLayer.jclinit_partialPositionList(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_partialPositionList: BasicArrayList | null = null;
    static get partialPositionList(): BasicArrayList | null {
        UnitLayer.jclinit();
        return UnitLayer.jv_partialPositionList;
    }
    static set partialPositionList(value: BasicArrayList | null) {
        UnitLayer.jclinit();
        UnitLayer.jv_partialPositionList = value;
    }
    static jclinit_partialPositionList(): void {
        UnitLayer.jv_partialPositionList = new BasicArrayListS().jinit_BasicArrayListS_1(4);
    }
    static readonly SENSOR_RANGE_MULTIPLIER: i32 = 6;
    @lazy static readonly MOVE: string | null = "Moving";
    basicColorFactory: BasicColorFactory | null = null;
    groupCommonFactory: GroupCommonFactory | null = null;
    layerPartialCellPositionsUtil: LayerPartialCellPositionsUtil | null = null;
    layerDistanceUtil_UnitLayer: LayerDistanceUtil | null = null;
    angleFactory: AngleFactory | null = null;
    cellPositionFactory: CellPositionFactory | null = null;
    maxResourceLoad: i16 = 0;
    vehicleProperties: VehicleProperties | null = null;
    accelerationBasicDecimal: BasicDecimal | null = null;
    decelerationBasicDecimal: BasicDecimal | null = null;
    trackingEvent: TrackingEvent | null = null;
    damageFloaters: DamageFloaters | null = null;
    damageFloatersPaintableInterface: Paintable | null = null;
    healthBar: Paintable | null = null;
    moveSoundInterface: Sound | null = null;
    initResourceAnimation: RotationAnimation | null = null;
    resourceAnimation: IndexedAnimation | null = null;
    initPathAnimation: PathAnimation | null = null;
    pathAnimation: Animation | null = null;
    captionAnimationHelper: CaptionAnimationHelperBase | null = null;
    decalAnimation: RotationAnimation | null = null;
    waypointLayerInterfaceFactoryInterface: LayerInterfaceFactoryInterface | null = null;
    resourceLoad: i32 = 0;
    weaponRange: i32 = 0;
    rtsLogHelper: RTSLayerLogHelper | null = null;
    rotationAnimationInterfaceP: RotationAnimation | null = null;
    movementAngle: NamedAngle | null = null;
    steeringInsideGeographicMapCellPosition: GeographicMapCellPosition | null = null;
    sensorGeographicMapCellPositionList: BasicArrayList | null = null;
    CAPITAL_EVENT: CapitalEvent | null = null;

    jfields_UnitLayer(): void {
    this.basicColorFactory = BasicColorFactory.getInstance();
    this.groupCommonFactory = GroupCommonFactory.getInstance();
    this.layerPartialCellPositionsUtil = LayerPartialCellPositionsUtil.getInstance();
    this.layerDistanceUtil_UnitLayer = LayerDistanceUtil.getInstance();
    this.angleFactory = AngleFactory.getInstance();
    this.cellPositionFactory = CellPositionFactory.getInstance();
    
    
    this.accelerationBasicDecimal = new BasicDecimal().jinit_BasicDecimal_1(1600);
    this.decelerationBasicDecimal = new BasicDecimal().jinit_BasicDecimal_1(-1000);
    
    this.damageFloaters = null;
    this.damageFloatersPaintableInterface = null;
    this.healthBar = null;
    
    
    this.resourceAnimation = changetype<IndexedAnimation | null>(jnp<NullIndexedAnimationFactory | null>(NullIndexedAnimationFactory.getFactoryInstance()).getInstance1(0));
    
    this.pathAnimation = jnp<NullAnimationFactory | null>(NullAnimationFactory.getFactoryInstance()).getInstance1(0);
    this.captionAnimationHelper = new CaptionAnimationHelper().jinit_CaptionAnimationHelper_5(jnp<AnimationInterfaceFactoryInterface | null>(jnp<FeaturedAnimationInterfaceFactoryInterfaceFactory | null>(FeaturedAnimationInterfaceFactoryInterfaceFactory.getInstance()).get(jnp<LayerCaptionResources | null>(LayerCaptionResources.getInstance()).RESOURCE)).getInstance1(0), -23, -25, 6, 0);
    
    
    this.resourceLoad = 0;
    this.weaponRange = 0;
    this.rtsLogHelper = RTSLayerLogHelper.getInstance();
    
    this.movementAngle = this.angleFactory!.NOT_ANGLE;
    this.steeringInsideGeographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    this.sensorGeographicMapCellPositionList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.CAPITAL_EVENT = new CapitalEvent().jinit_CapitalEvent_1(this);
    }
    

    jinit_UnitLayer_25(remoteInfo: RemoteInfo | null, parentLayer: PathFindingLayerInterface | null, advancedRTSProperties: AdvancedRTSProperties | null, groupInterface: StaticArray<Group | null> | null, rootName: string | null, name: string | null, vehicleProperties: VehicleProperties | null, healthInterface: Health | null, maxResourceLoad: JInteger | null, moveSoundInterface: Sound | null, waypointLayerInterfaceFactoryInterface: LayerInterfaceFactoryInterface | null, animationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, emptyAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, baseAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, buildAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, verticleBuildAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, decalAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, resourceAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, proceduralAnimationInterfaceFactoryInterface: ProceduralAnimationInterfaceFactoryInterface | null, rectangle: Rectangle | null, direction: Direction | null, x: i32, y: i32, z: i32, viewPosition: ViewPositionBase | null): UnitLayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_AdvancedRTSGameLayer_18(remoteInfo, parentLayer, advancedRTSProperties, groupInterface, rootName, name, healthInterface, new WaypointRTSFormInput().jinit_WaypointRTSFormInput_2(groupInterface, true), animationInterfaceFactoryInterface, emptyAnimationInterfaceFactoryInterface, baseAnimationInterfaceFactoryInterface, buildAnimationInterfaceFactoryInterface, verticleBuildAnimationInterfaceFactoryInterface, proceduralAnimationInterfaceFactoryInterface, rectangle, x, y, viewPosition);
        this.jfields_UnitLayer(); if (JThrowable.pending !== null) return this;
        this.setCollidableInferface(new CollidableUnitBehavior().jinit_CollidableUnitBehavior_1(true)); if (JThrowable.pending !== null) return this;
        this.waypointLayerInterfaceFactoryInterface = waypointLayerInterfaceFactoryInterface;
        { const jt = maxResourceLoad!.shortValue(); if (JThrowable.pending !== null) return this; this.maxResourceLoad = jt; }; if (JThrowable.pending !== null) return this;
        this.moveSoundInterface = moveSoundInterface;
        if (jnp<Features | null>(Features.getInstance()).isFeature(jnp<GameFeatureFactory | null>(GameFeatureFactory.getInstance()).DAMAGE_FLOATERS)) { if (JThrowable.pending !== null) return this;
            { const jt = new PtsDamageFloaters().jinit_PtsDamageFloaters_1(this); if (JThrowable.pending !== null) return this; this.damageFloaters = jt; }; if (JThrowable.pending !== null) return this;
            this.damageFloatersPaintableInterface = this.damageFloaters;
        } else { if (JThrowable.pending !== null) return this;
            { const jt = NullPaintable.getInstance(); if (JThrowable.pending !== null) return this; this.damageFloatersPaintableInterface = jt; }; if (JThrowable.pending !== null) return this;
            { const jt = new DamageFloaters().jinit_DamageFloaters_0(); if (JThrowable.pending !== null) return this; this.damageFloaters = jt; }; if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        if (jnp<Features | null>(Features.getInstance()).isFeature(jnp<GameFeatureFactory | null>(GameFeatureFactory.getInstance()).HEALTH_BARS)) { if (JThrowable.pending !== null) return this;
            { const jt = new HealthBar().jinit_HealthBar_4(this, this.getHealthInterface(), new HealthBarTwodAnimation().jinit_HealthBarTwodAnimation_2(changetype<AllBinaryLayer | null>(this), jnp<BasicHudFactory | null>(BasicHudFactory.getInstance()).BOTTOMLEFT), -1); if (JThrowable.pending !== null) return this; this.healthBar = jt; }; if (JThrowable.pending !== null) return this;
        } else { if (JThrowable.pending !== null) return this;
            { const jt = NullPaintable.getInstance(); if (JThrowable.pending !== null) return this; this.healthBar = jt; }; if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        { const jt = changetype<RotationAnimation | null>(decalAnimationInterfaceFactoryInterface!.getInstance1(0)); if (JThrowable.pending !== null) return this; this.decalAnimation = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<RotationAnimation | null>(resourceAnimationInterfaceFactoryInterface!.getInstance1(0)); if (JThrowable.pending !== null) return this; this.initResourceAnimation = jt; }; if (JThrowable.pending !== null) return this;
        this.initResourceAnimation!.setFrameByDirection(direction); if (JThrowable.pending !== null) return this;
        this.decalAnimation!.setFrameByDirection(direction); if (JThrowable.pending !== null) return this;
        this.rotationAnimationInterfaceP = changetype<RotationAnimation | null>(this.indexedButShouldBeRotationAnimationInterface);
        this.rotationAnimationInterfaceP!.setFrameByDirection(direction); if (JThrowable.pending !== null) return this;
        this.setMaxLevel(12); if (JThrowable.pending !== null) return this;
        this.vehicleProperties = vehicleProperties;
        { const jt = new TrackingEvent().jinit_TrackingEvent_1(this); if (JThrowable.pending !== null) return this; this.trackingEvent = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new PathAnimation().jinit_PathAnimation_2(this, LinePathRelativeAnimation.getInstance()); if (JThrowable.pending !== null) return this; this.initPathAnimation = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        super.setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
        this.initPathAnimation!.setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
    }
    

    updateWaypointBehavior(geographicMapInterface: BasicGeographicMap | null): void {
        if (JThrowable.pending !== null) return;
        let hashtable: ABHashtable | null = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable(); if (JThrowable.pending !== null) return;
        hashtable!.put(this.groupCommonFactory!.ID, this.getGroupInterface()); if (JThrowable.pending !== null) return;
        hashtable!.put(Layer.ID, this); if (JThrowable.pending !== null) return;
        hashtable!.put(AllBinaryGameLayerManager.ID, this.allBinaryGameLayerManagerP); if (JThrowable.pending !== null) return;
        this.setWaypointBehavior(new UnitWaypointBehavior2().jinit_UnitWaypointBehavior2_2(this, changetype<AdvancedRTSGameLayer | null>(this.waypointLayerInterfaceFactoryInterface!.getNextInstance(hashtable, this.x, this.y, this.z)))); if (JThrowable.pending !== null) return;
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return;
        let waypoint: WaypointBase | null = (J2MEUtil.isHTML() ? new MultipassNoCacheWaypoint().jinit_MultipassNoCacheWaypoint_2(this, AttackSound.getInstance()) : new NoCacheWaypoint().jinit_NoCacheWaypoint_2(this, AttackSound.getInstance())); if (JThrowable.pending !== null) return;
        jnp(this.getWaypointBehavior()).setWaypoint(waypoint); if (JThrowable.pending !== null) return;
        super.updateWaypointBehavior(geographicMapInterface); if (JThrowable.pending !== null) return;
        this.initRangeHack(); if (JThrowable.pending !== null) return;
    }
    

    construct(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        super.construct(rtsPlayerLayerInterface); if (JThrowable.pending !== null) return;
        jnp<TrackingEventHandler | null>(TrackingEventHandler.getInstance()).addListenerInterface(this); if (JThrowable.pending !== null) return;
        jnp<WaypointEventHandler | null>(WaypointEventHandlerFactory.getInstance1(JArrays.get(this.getGroupInterface(), 0))).addListenerInterface(this.getUnitWaypointBehavior()); if (JThrowable.pending !== null) return;
        jnp<BuildingEventHandler | null>(BuildingEventHandler.getInstance()).addListenerInterface(this); if (JThrowable.pending !== null) return;
        jnp(this.getUnitWaypointBehavior()).setCurrentPathGeographicMapCellPosition(this.getCurrentGeographicMapCellPosition()); if (JThrowable.pending !== null) return;
        this.updateSensorGeographicMapCellPositionList(); if (JThrowable.pending !== null) return;
        jnp(this.getUnitWaypointBehavior()).setLastPathGeographicMapCellPosition(jnp(this.getUnitWaypointBehavior()).getCurrentPathGeographicMapCellPosition()); if (JThrowable.pending !== null) return;
    }
    

    updateSensorGeographicMapCellPositionList(): void {
        if (JThrowable.pending !== null) return;
        if (jnp<VisibleCellPositionsSingleton | null>(VisibleCellPositionsSingleton.getInstance()).shouldProcess()) { if (JThrowable.pending !== null) return;
            let currentGeographicMapCellPosition: GeographicMapCellPosition | null = this.getCurrentGeographicMapCellPosition(); if (JThrowable.pending !== null) return;
            this.sensorGeographicMapCellPositionList!.clear(); if (JThrowable.pending !== null) return;
            this.sensorGeographicMapCellPositionList!.add(currentGeographicMapCellPosition); if (JThrowable.pending !== null) return;
            let sensorRange: i32 = this.weaponRange * UnitLayer.SENSOR_RANGE_MULTIPLIER;
            let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(this.allBinaryGameLayerManagerP);
            let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
            let tiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
            let totalCells: i32 = (jidiv(<i32>(sensorRange), <i32>(tiledLayer!.getCellHeight()))) / 2; if (JThrowable.pending !== null) return;
            let geographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = geographicMapInterface!.getGeographicMapCellPositionFactory(); if (JThrowable.pending !== null) return;
            let column: i32 = currentGeographicMapCellPosition!.getColumn(); if (JThrowable.pending !== null) return;
            let row: i32 = currentGeographicMapCellPosition!.getRow(); if (JThrowable.pending !== null) return;
            let lastColumn: i32 = column + totalCells;
            let lastRow: i32 = row + totalCells;
            if (lastColumn > tiledLayer!.getColumns()) { if (JThrowable.pending !== null) return;
                { const jt = tiledLayer!.getColumns(); if (JThrowable.pending !== null) return; lastColumn = jt; }; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            if (lastRow > tiledLayer!.getRows()) { if (JThrowable.pending !== null) return;
                { const jt = tiledLayer!.getRows(); if (JThrowable.pending !== null) return; lastRow = jt; }; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            let firstColumn: i32 = column - totalCells;
            let firstRow: i32 = row - totalCells;
            if (firstColumn < 0) {
                firstColumn = 0;
            }
            if (firstRow < 0) {
                firstRow = 0;
            }
            for (let index: i32 = lastColumn - 1; index >= firstColumn; index--) {
                for (let index2: i32 = lastRow - 1; index2 >= firstRow; index2--) {
                    let geographicMapCellPosition: GeographicMapCellPosition | null = geographicMapCellPositionFactory!.getAt(index, index2); if (JThrowable.pending !== null) return;
                    if (!this.sensorGeographicMapCellPositionList!.contains(geographicMapCellPosition)) { if (JThrowable.pending !== null) return;
                        this.sensorGeographicMapCellPositionList!.add(geographicMapCellPosition); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getSensorGeographicMapCellPositionList(): BasicArrayList | null {
        return this.sensorGeographicMapCellPositionList;
    }
    

    select(): void {
        if (JThrowable.pending !== null) return;
        this.pathAnimation = this.initPathAnimation;
        super.select(); if (JThrowable.pending !== null) return;
    }
    

    deselect(): void {
        if (JThrowable.pending !== null) return;
        { const jt = jnp<NullAnimationFactory | null>(NullAnimationFactory.getFactoryInstance()).getInstance1(0); if (JThrowable.pending !== null) return; this.pathAnimation = jt; }; if (JThrowable.pending !== null) return;
        super.deselect(); if (JThrowable.pending !== null) return;
    }
    

    setSelected(selected: bool): void {
        if (JThrowable.pending !== null) return;
        super.setSelected(selected); if (JThrowable.pending !== null) return;
        if (selected) {
            if (this.debug) {
                { const jt = RTSLayerSelectedLogHelper.getInstance(); if (JThrowable.pending !== null) return; this.rtsLogHelper = jt; }; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            { const jt = RTSLayer2SelectedLogHelper.getInstance(); if (JThrowable.pending !== null) return; this.rtsLayer2LogHelper = jt; }; if (JThrowable.pending !== null) return;
        } else {
            if (this.debug) {
                { const jt = RTSLayerLogHelper.getInstance(); if (JThrowable.pending !== null) return; this.rtsLogHelper = jt; }; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            { const jt = RTSLayer2LogHelper.getInstance(); if (JThrowable.pending !== null) return; this.rtsLayer2LogHelper = jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setClosestGeographicMapCellHistory(pathsList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        this.rtsLogHelper!.setClosestGeographicMapCellHistory(this, pathsList); if (JThrowable.pending !== null) return;
        let closestIndex: i32 = -1;
        let shortestDistance: i32 = JInteger.MAX_VALUE;
        let currentDistance: i32 = JInteger.MAX_VALUE;
        for (let index: i32 = pathsList!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let geographicMapCellPositionBasicArrayList: BasicArrayList | null = changetype<BasicArrayList | null>(pathsList!.get(index)); if (JThrowable.pending !== null) return;
            let geographicMapCellPosition: GeographicMapCellPosition | null = changetype<GeographicMapCellPosition | null>(geographicMapCellPositionBasicArrayList!.get(geographicMapCellPositionBasicArrayList!.size() - 1)); if (JThrowable.pending !== null) return;
            { const jt = this.layerDistanceUtil_UnitLayer!.getDistanceAt(this, geographicMapCellPosition!.getMidPoint()); if (JThrowable.pending !== null) return; currentDistance = jt; }; if (JThrowable.pending !== null) return;
            if (currentDistance < shortestDistance) {
                shortestDistance = currentDistance;
                closestIndex = index;
            }
        } if (JThrowable.pending !== null) return;
        if (closestIndex >= 0) {
            let geographicMapCellPositionBasicArrayList: BasicArrayList | null = changetype<BasicArrayList | null>(pathsList!.get(closestIndex)); if (JThrowable.pending !== null) return;
            let geographicMapCellPosition: GeographicMapCellPosition | null = changetype<GeographicMapCellPosition | null>(geographicMapCellPositionBasicArrayList!.get(0)); if (JThrowable.pending !== null) return;
            this.teleportTo(geographicMapCellPosition); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    init(geographicMapCellHistory: GeographicMapCellHistory | null, geographicMapCellPositionBasicArrayList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        geographicMapCellHistory!.trackAll(geographicMapCellPositionBasicArrayList); if (JThrowable.pending !== null) return;
    }
    

    onMovement(trackingEvent: TrackingEvent | null): void {
        if (JThrowable.pending !== null) return;
        do {
            let layerInterface: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(jnn(trackingEvent).getLayerInterface()); if (JThrowable.pending !== null) break;
            if (JArrays.getn(jnn(layerInterface).getGroupInterface(), 0) != JArrays.getn(this.getGroupInterface(), 0)) { if (JThrowable.pending !== null) break;
                jnn(jnn(this.getUnitWaypointBehavior()).getPossibleTargetList()).add(layerInterface); if (JThrowable.pending !== null) break;
                { const jarg1 = this.getTrackingEvent(); if (JThrowable.pending !== null) break; jnn(layerInterface).onMovementFound(jarg1); } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "onMovement", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    onMovementFound(trackingEvent: TrackingEvent | null): void {
        if (JThrowable.pending !== null) return;
        let layerInterface: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(trackingEvent!.getLayerInterface()); if (JThrowable.pending !== null) return;
        if (JArrays.get(layerInterface!.getGroupInterface(), 0) != JArrays.get(this.getGroupInterface(), 0)) { if (JThrowable.pending !== null) return;
            jnp(jnp(this.getUnitWaypointBehavior()).getPossibleTargetList()).add(layerInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    initRangeHack(): void {
        if (JThrowable.pending !== null) return;
        let basicWeaponPart: BasicWeaponPart | null = changetype<BasicWeaponPart | null>(JArrays.get(this.getPartInterfaceArray(), 0)); if (JThrowable.pending !== null) return;
        let weaponProperties: WeaponProperties | null = basicWeaponPart!.getWeaponProperties(); if (JThrowable.pending !== null) return;
        { const jt = weaponProperties!.getRange(); if (JThrowable.pending !== null) return; this.weaponRange = jt; }; if (JThrowable.pending !== null) return;
        { const jt = AdjustedCircleAnimation.createW(this.weaponRange, this.weaponRange, this.getWidth(), this.basicColorFactory!.GREEN); if (JThrowable.pending !== null) return; this.initRangeAnimation = jt; }; if (JThrowable.pending !== null) return;
        let sensorRange: i32 = this.weaponRange * UnitLayer.SENSOR_RANGE_MULTIPLIER;
        { const jt = AdjustedCircleAnimation.createW(sensorRange, sensorRange, this.getWidth(), this.basicColorFactory!.RED); if (JThrowable.pending !== null) return; this.initSensorRangeAnimation = jt; }; if (JThrowable.pending !== null) return;
        jnp(this.getUnitWaypointBehavior()).initRange(this.weaponRange); if (JThrowable.pending !== null) return;
        { const jo = this.fireTimeHelper; const jt = ((<i32>(weaponProperties!.getReloadTime()))); if (JThrowable.pending !== null) return; jo!.delay = jt; }; if (JThrowable.pending !== null) return;
    }
    

    processBuiltTick(allBinaryLayerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        if (!jnp(this.getHealthInterface()).isAlive()) { if (JThrowable.pending !== null) return;
            if (this.isReadyForExplosion()) { if (JThrowable.pending !== null) return;
                let currentFrame: i32 = this.destroyAnimationInterface!.getFrame(); if (JThrowable.pending !== null) return;
                let size: i32 = this.destroyAnimationInterface!.getSize() - 1; if (JThrowable.pending !== null) return;
                if (currentFrame == size) {
                    if (!jnp(this.getHealthInterface()).isAlive()) { if (JThrowable.pending !== null) return;
                        this.setDestroyed(true); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } else {
                    this.destroyAnimationInterface!.nextFrame(); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                this.setAnimationInterface(this.destroyAnimationInterface); if (JThrowable.pending !== null) return;
                jnp<PlayerQueue | null>(SecondaryPlayerQueueFactory.getInstance()).add(ExplosionBasicSound.getInstance()); if (JThrowable.pending !== null) return;
                this.shakeListener!.onSmallShakeEvent(); if (JThrowable.pending !== null) return;
                this.vibration!.vibrate(this.duration, 0, 0); if (JThrowable.pending !== null) return;
                this.setReadyForExplosion(true); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            super.processBuiltTick(allBinaryLayerManager); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.captionAnimationHelper!.tick(); if (JThrowable.pending !== null) return;
        jnp(this.getUnitWaypointBehavior()).processTick(allBinaryLayerManager); if (JThrowable.pending !== null) return;
    }
    

    teleportTo(geographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        let point: GPoint | null = geographicMapCellPosition!.getMidPoint(); if (JThrowable.pending !== null) return;
        this.setPosition(point!.getX() - this.getHalfWidth(), point!.getY() - this.getHalfHeight(), this.z); if (JThrowable.pending !== null) return;
    }
    

    getCurrentGeographicMapCellPosition(): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(this.allBinaryGameLayerManagerP);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return null;
        let geographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXY(this.x + this.getHalfWidth(), this.y + this.getHalfHeight()); if (JThrowable.pending !== null) return null;
        let raceTrackGeographicMap: RaceTrackGeographicMap | null = changetype<RaceTrackGeographicMap | null>(geographicMapInterface);
        if (!raceTrackGeographicMap!.isValid(geographicMapCellPosition)) { if (JThrowable.pending !== null) return null;
            { JThrowable.raise(new JException().jinit_JException_1(jstr("Position is not really on the map: ") + jstr(geographicMapCellPosition))); return null; }
        } if (JThrowable.pending !== null) return null;
        return geographicMapCellPosition;
    }
    

    fire(layerManager: AllBinaryLayerManager | null, gameKeyEvent: GameKeyEvent | null): void {
        if (JThrowable.pending !== null) return;
        if (this.fireTimeHelper!.isTimeTNT()) { if (JThrowable.pending !== null) return;
            this.fireAll(layerManager); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            this.reload(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    left(): void {
        if (JThrowable.pending !== null) return;
        this.initResourceAnimation!.previousRotation(); if (JThrowable.pending !== null) return;
        this.decalAnimation!.previousRotation(); if (JThrowable.pending !== null) return;
        this.rotationAnimationInterfaceP!.previousRotation(); if (JThrowable.pending !== null) return;
    }
    

    right(): void {
        if (JThrowable.pending !== null) return;
        this.initResourceAnimation!.nextRotation(); if (JThrowable.pending !== null) return;
        this.decalAnimation!.nextRotation(); if (JThrowable.pending !== null) return;
        this.rotationAnimationInterfaceP!.nextRotation(); if (JThrowable.pending !== null) return;
    }
    

    down(): void {
        if (JThrowable.pending !== null) return;
        let velocityProperties: VelocityProperties | null = jnp(this.getVehicleProperties()).getVelocityProperties(); if (JThrowable.pending !== null) return;
        if (!velocityProperties!.isOverXYMaxForwardVelocity()) { if (JThrowable.pending !== null) return;
            this.accelerate(this.decelerationBasicDecimal); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    up(): void {
        if (JThrowable.pending !== null) return;
        let velocityProperties: VelocityProperties | null = jnp(this.getVehicleProperties()).getVelocityProperties(); if (JThrowable.pending !== null) return;
        if (!velocityProperties!.isOverXYMaxForwardVelocity()) { if (JThrowable.pending !== null) return;
            this.accelerate(this.accelerationBasicDecimal); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    initInputProcessors(): void {
        if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.RIGHT, new SpecialRightGameInputProcessor().jinit_SpecialRightGameInputProcessor_1(this)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.LEFT, new SpecialLeftGameInputProcessor().jinit_SpecialLeftGameInputProcessor_1(this)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.KEY_NUM0, new SpecialFireGameInputProcessor().jinit_SpecialFireGameInputProcessor_1(this)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.KEY_POUND, JArrays.get(this.inputProcessorArray, Canvas.KEY_NUM0)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.DOWN, new SpecialDownGameInputProcessor().jinit_SpecialDownGameInputProcessor_1(this)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.UP, new SpecialUpGameInputProcessor().jinit_SpecialUpGameInputProcessor_1(this)); if (JThrowable.pending !== null) return;
        super.initInputProcessors(); if (JThrowable.pending !== null) return;
    }
    

    processInput(layerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        let list: BasicArrayList | null = this.getGameKeyEventList(); if (JThrowable.pending !== null) return;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < size; index++) {
            let anyType: Object | null = list!.get(index); if (JThrowable.pending !== null) return;
            let key: i32 = GameKeyEventUtil.getKey(anyType); if (JThrowable.pending !== null) return;
            jnp(JArrays.get(this.inputProcessorArray, key)).processEvent(layerManager, GameKeyEvent.NONE); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        list!.clear(); if (JThrowable.pending !== null) return;
        this.groundFriction(); if (JThrowable.pending !== null) return;
        this.move(); if (JThrowable.pending !== null) return;
    }
    

    accelerate(accelerate: BasicDecimal | null): void {
        if (JThrowable.pending !== null) return;
        jnp(jnp(this.getVehicleProperties()).getVelocityProperties()).addVelocityi(accelerate!.getUnscaled(), (<i32>(jnp<AngleInfo | null>(this.rotationAnimationInterfaceP!.getAngleInfoP()).getAngle())), 90); if (JThrowable.pending !== null) return;
    }
    

    fireAll(layerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        let angleInfo: AngleInfo | null = this.rotationAnimationInterfaceP!.getAngleInfoP(); if (JThrowable.pending !== null) return;
        let angle: i32 = (<i32>((angleInfo!.getAngle() + this.slightAngle))); if (JThrowable.pending !== null) return;
        this.hashtable!.put(jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(1), jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt((<i32>(jnp<Angle | null>(jnp<AngleFactory | null>(AngleFactory.getInstance()).getAt(angle)).getValue())))); if (JThrowable.pending !== null) return;
        let salvoInterface: SalvoInterface | null = changetype<SalvoInterface | null>(JArrays.get(this.getPartInterfaceArray(), 0)); if (JThrowable.pending !== null) return;
        salvoInterface!.process(layerManager, (<i16>(angle)), (<i16>(90))); if (JThrowable.pending !== null) return;
    }
    

    downgrade(): void {
        if (JThrowable.pending !== null) return;
        if (this.getLevel() > 1) { if (JThrowable.pending !== null) return;
            super.downgrade(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    upgrade(): void {
        if (JThrowable.pending !== null) return;
        super.upgrade(); if (JThrowable.pending !== null) return;
        this.initRangeHack(); if (JThrowable.pending !== null) return;
    }
    

    groundFriction(): void {
        if (JThrowable.pending !== null) return;
        let vehicleFrictionProperties: VehicleFrictionProperties | null = jnp(this.getVehicleProperties()).getVehicleFrictionProperties(); if (JThrowable.pending !== null) return;
        jnp(jnp(this.getVehicleProperties()).getVehicleFrictionProperties()).friction(jnp(this.getVehicleProperties()).getVelocityProperties(), vehicleFrictionProperties!.getTireFrictionNominator()); if (JThrowable.pending !== null) return;
    }
    

    trackTo(reason: string | null): void {
        if (JThrowable.pending !== null) return;
        let waypointBehaviorBase: WaypointBehaviorBase | null = changetype<WaypointBehaviorBase | null>(this.waypointBehaviorBase);
        let nextUnvisitedPathGeographicMapCellPosition: GeographicMapCellPosition | null = waypointBehaviorBase!.getNextUnvisitedPathGeographicMapCellPosition(); if (JThrowable.pending !== null) return;
        let point: GPoint | null = nextUnvisitedPathGeographicMapCellPosition!.getMidPoint(); if (JThrowable.pending !== null) return;
        let dx: i32 = (this.getXP() + this.getHalfWidth()) - point!.getX(); if (JThrowable.pending !== null) return;
        let dy: i32 = (this.getYP() + this.getHalfHeight()) - point!.getY(); if (JThrowable.pending !== null) return;
        this.rtsLogHelper!.trackTo(this, nextUnvisitedPathGeographicMapCellPosition, dx, dy, reason); if (JThrowable.pending !== null) return;
        this.trackToDXY(dx, dy); if (JThrowable.pending !== null) return;
    }
    

    trackToDXY(dx: i32, dy: i32): void {
        if (JThrowable.pending !== null) return;
        let angleOfTarget: i32 = 0;
        this.trackToDXYTargetAngle(dx, dy, angleOfTarget); if (JThrowable.pending !== null) return;
    }
    

    turnTo(dx: i32, dy: i32, targetAngle: i32): bool {
        if (JThrowable.pending !== null) return false;
        let waypointBehaviorBase: WaypointBehaviorBase | null = changetype<WaypointBehaviorBase | null>(this.waypointBehaviorBase);
        let nextUnvisitedPathGeographicMapCellPosition: GeographicMapCellPosition | null = waypointBehaviorBase!.getNextUnvisitedPathGeographicMapCellPosition(); if (JThrowable.pending !== null) return false;
        let evading: bool = false;
        if (jnp(this.getUnitWaypointBehavior()).getSensorAction() == jnp<SensorActionFactory | null>(SensorActionFactory.getInstance()).EVADE) { if (JThrowable.pending !== null) return false;
            this.rtsLogHelper!.evade(this); if (JThrowable.pending !== null) return false;
            evading = true;
            targetAngle += 180;
        } if (JThrowable.pending !== null) return false;
        let angleInfo: AngleInfo | null = this.rotationAnimationInterfaceP!.getAngleInfoP(); if (JThrowable.pending !== null) return false;
        let angle: i32 = jnp<FrameUtil | null>(FrameUtil.getInstance()).adjustAngleToFrameAngle((<i32>((<i32>(angleInfo!.getAngle())))) - 270); if (JThrowable.pending !== null) return false;
        this.rtsLogHelper!.turnTo(this, dx, dy, angleInfo, angle, this.movementAngle, evading, targetAngle); if (JThrowable.pending !== null) return false;
        let gameKeyEventFactory: GameKeyEventFactory | null = GameKeyEventFactory.getInstance(); if (JThrowable.pending !== null) return false;
        if (dx == 0 && dy == 0) {
            this.rtsLogHelper!.doneMoving(this); if (JThrowable.pending !== null) return false;
            return true;
        } else if (((<i32>(this.movementAngle!.getValue()))) == angle) { if (JThrowable.pending !== null) return false;
            if (dx > 0 && this.movementAngle == this.angleFactory!.LEFT) {
                this.rtsLogHelper!.movingLeft(this); if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
            if (dx < 0 && this.movementAngle == this.angleFactory!.RIGHT) {
                this.rtsLogHelper!.movingRight(this); if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
            if (dy > 0 && this.movementAngle == this.angleFactory!.UP) {
                this.rtsLogHelper!.movingUp(this); if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
            if (dy < 0 && this.movementAngle == this.angleFactory!.DOWN) {
                this.rtsLogHelper!.movingDown(this); if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
            this.rtsLogHelper!.currentMoveEnded(this); if (JThrowable.pending !== null) return false;
            if (this.movementAngle == this.angleFactory!.LEFT || this.movementAngle == this.angleFactory!.RIGHT) {
                this.handleDeltalY(dx, dy); if (JThrowable.pending !== null) return false;
            } else if (this.movementAngle == this.angleFactory!.UP || this.movementAngle == this.angleFactory!.DOWN) {
                this.handleDeltalX(dx, dy); if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            if (nextUnvisitedPathGeographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
                if (this.steeringInsideGeographicMapCellPosition != nextUnvisitedPathGeographicMapCellPosition) {
                    if (JMath.abs(dx) > JMath.abs(dy) && dy != 0) { if (JThrowable.pending !== null) return false;
                        this.handleDeltalY(dx, dy); if (JThrowable.pending !== null) return false;
                    } else { if (JThrowable.pending !== null) return false; if (dx != 0) {
                        this.handleDeltalX(dx, dy); if (JThrowable.pending !== null) return false;
                    } else {
                        this.handleDeltalY(dx, dy); if (JThrowable.pending !== null) return false;
                    } } if (JThrowable.pending !== null) return false;
                } if (JThrowable.pending !== null) return false;
                let deltaAngle2: i32 = this.movementAngle!.getValue() - angle; if (JThrowable.pending !== null) return false;
                if (deltaAngle2 > 0) {
                    this.rtsLogHelper!.rotateRight(this); if (JThrowable.pending !== null) return false;
                    jnp(this.getGameKeyEventList()).add(gameKeyEventFactory!.getInstanceForKey(this, Canvas.RIGHT)); if (JThrowable.pending !== null) return false;
                } else {
                    this.rtsLogHelper!.rotateLeft(this); if (JThrowable.pending !== null) return false;
                    jnp(this.getGameKeyEventList()).add(gameKeyEventFactory!.getInstanceForKey(this, Canvas.LEFT)); if (JThrowable.pending !== null) return false;
                } if (JThrowable.pending !== null) return false;
                return true;
            } else {
                this.rtsLogHelper!.noRotation(this); if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    handleDeltalX(dx: i32, dy: i32): void {
        if (JThrowable.pending !== null) return;
        let waypointBehaviorBase: WaypointBehaviorBase | null = changetype<WaypointBehaviorBase | null>(this.waypointBehaviorBase);
        let nextUnvisitedPathGeographicMapCellPosition: GeographicMapCellPosition | null = waypointBehaviorBase!.getNextUnvisitedPathGeographicMapCellPosition(); if (JThrowable.pending !== null) return;
        if (dx > 0) {
            this.movementAngle = this.angleFactory!.LEFT;
            this.steeringInsideGeographicMapCellPosition = nextUnvisitedPathGeographicMapCellPosition;
        } else {
            this.movementAngle = this.angleFactory!.RIGHT;
            this.steeringInsideGeographicMapCellPosition = nextUnvisitedPathGeographicMapCellPosition;
        }
        this.rtsLogHelper!.handle(this, this.movementAngle); if (JThrowable.pending !== null) return;
    }
    

    handleDeltalY(dx: i32, dy: i32): void {
        if (JThrowable.pending !== null) return;
        let waypointBehaviorBase: WaypointBehaviorBase | null = changetype<WaypointBehaviorBase | null>(this.waypointBehaviorBase);
        let nextUnvisitedPathGeographicMapCellPosition: GeographicMapCellPosition | null = waypointBehaviorBase!.getNextUnvisitedPathGeographicMapCellPosition(); if (JThrowable.pending !== null) return;
        if (dy > 0) {
            this.movementAngle = this.angleFactory!.UP;
            this.steeringInsideGeographicMapCellPosition = nextUnvisitedPathGeographicMapCellPosition;
        } else {
            this.movementAngle = this.angleFactory!.DOWN;
            this.steeringInsideGeographicMapCellPosition = nextUnvisitedPathGeographicMapCellPosition;
        }
        this.rtsLogHelper!.handle(this, this.movementAngle); if (JThrowable.pending !== null) return;
    }
    

    trackToDXYTargetAngle(dx: i32, dy: i32, targetAngle: i32): void {
        if (JThrowable.pending !== null) return;
        let list: BasicArrayList | null = jnp(this.getUnitWaypointBehavior()).getSteeringVisitorList(); if (JThrowable.pending !== null) return;
        if (list!.size() > 0) { if (JThrowable.pending !== null) return;
            for (let index: i32 = list!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
                let steeringVisitor: SteeringVisitor | null = changetype<SteeringVisitor | null>(list!.get(index)); if (JThrowable.pending !== null) return;
                let anyType: Object | null = steeringVisitor!.visit_1_Object(this); if (JThrowable.pending !== null) return;
                if (anyType == null) {
                    list!.removeAt(index); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.fireOrMove(); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return; if (!this.turnTo(dx, dy, targetAngle)) { if (JThrowable.pending !== null) return;
            this.fireOrMove(); if (JThrowable.pending !== null) return;
        } } if (JThrowable.pending !== null) return;
    }
    

    fireOrMove(): void {
        if (JThrowable.pending !== null) return;
        let gameKeyEventFactory: GameKeyEventFactory | null = GameKeyEventFactory.getInstance(); if (JThrowable.pending !== null) return;
        if (jnp(this.getUnitWaypointBehavior()).needToMove()) { if (JThrowable.pending !== null) return;
            this.rtsLayer2LogHelper!.steeringUp(this); if (JThrowable.pending !== null) return;
            if (this.showMoreCaptionStates && !this.captionAnimationHelper!.isShowing()) { if (JThrowable.pending !== null) return;
                this.captionAnimationHelper!.update(UnitLayer.MOVE, this.basicColorFactory!.GREEN); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            jnp(this.getGameKeyEventList()).add(gameKeyEventFactory!.getInstanceForKey(this, Canvas.UP)); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            this.captionAnimationHelper!.update(jnp<CommonPhoneStrings | null>(CommonPhoneStrings.getInstance()).FIRE, this.basicColorFactory!.RED); if (JThrowable.pending !== null) return;
            this.rtsLayer2LogHelper!.steeringFireOrStop(this); if (JThrowable.pending !== null) return;
            this.allStop(); if (JThrowable.pending !== null) return;
            jnp(this.getGameKeyEventList()).add(gameKeyEventFactory!.getInstanceForKey(this, Canvas.KEY_NUM0)); if (JThrowable.pending !== null) return;
            jnp<TrackingEventHandler | null>(TrackingEventHandler.getInstance()).fireEvent(this.getTrackingEvent()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    move(): void {
        if (JThrowable.pending !== null) return;
        do {
            let velocityProperties: VelocityProperties | null = jnn(this.getVehicleProperties()).getVelocityProperties(); if (JThrowable.pending !== null) break;
            let velocityXScaled: i64 = (<i64>(jnn(jnn(velocityProperties).getVelocityXBasicDecimalP()).getScaled())); if (JThrowable.pending !== null) break;
            let velocityYScaled: i64 = (<i64>(jnn(jnn(velocityProperties).getVelocityYBasicDecimalP()).getScaled())); if (JThrowable.pending !== null) break;
            jnn(this.getUnitWaypointBehavior()).move(); if (JThrowable.pending !== null) break;
            if (velocityXScaled != (<i64>0) || velocityYScaled != (<i64>0)) {
                jnn(this.getUnitWaypointBehavior()).setMoving(true); if (JThrowable.pending !== null) break;
                let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(this.allBinaryGameLayerManagerP);
                let geographicMapInterface: BasicGeographicMap | null = JArrays.getn(jnn(geographicMapCompositeInterface).getGeographicMapInterface(), 0); if (JThrowable.pending !== null) break;
                { const jarg1 = geographicMapInterface; const jarg2 = this; const jarg3 = (<i32>(velocityXScaled)); const jarg4 = (<i32>(velocityYScaled)); const jarg5 = UnitLayer.getPartialpositionlist(); if (JThrowable.pending !== null) break; jnn(this.layerPartialCellPositionsUtil).getAllDXY(jarg1, jarg2, jarg3, jarg4, jarg5); } if (JThrowable.pending !== null) break;
                let cellPosition: GeographicMapCellPosition | null = changetype<GeographicMapCellPosition | null>(jnn(DropCellPositionHistory.getInstance()).getCellPositionWithDrop(UnitLayer.getPartialpositionlist())); if (JThrowable.pending !== null) break;
                if (cellPosition == jnn(this.cellPositionFactory).NONE) { if (JThrowable.pending !== null) break;
                    let tiledLayer: AllBinaryTiledLayer | null = jnn(geographicMapInterface).getAllBinaryTiledLayer(); if (JThrowable.pending !== null) break;
                    let tiledLayerUtil: TiledLayerUtil | null = TiledLayerUtil.getInstance(); if (JThrowable.pending !== null) break;
                    let x: i32 = this.x + (<i32>(velocityXScaled));
                    let y: i32 = this.y + (<i32>(velocityYScaled));
                    { const jt = jnn(tiledLayerUtil).keepOnMapX(tiledLayer, x, this.getWidth()); if (JThrowable.pending !== null) break; x = jt; }; if (JThrowable.pending !== null) break;
                    { const jt = jnn(tiledLayerUtil).keepOnMapY(tiledLayer, y, this.getHeight()); if (JThrowable.pending !== null) break; y = jt; }; if (JThrowable.pending !== null) break;
                    this.setPosition(x, y, this.z); if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break;
                    let allbinaryLayer: AllBinaryLayer | null = jnn(DropCellPositionHistory.getInstance()).getLayerInterface(cellPosition); if (JThrowable.pending !== null) break;
                    jnn(this.getUnitWaypointBehavior()).setMovingFromStopped(false); if (JThrowable.pending !== null) break;
                    jnn(this.getUnitWaypointBehavior()).addBuildingChase(allbinaryLayer, cellPosition); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            if (jnn(this.getUnitWaypointBehavior()).isMoving()) { if (JThrowable.pending !== null) break;
                jnn(TrackingEventHandler.getInstance()).fireEvent(this.getTrackingEvent()); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                jnn(this.getUnitWaypointBehavior()).setMovingFromStopped(false); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            if (jnn(this.getUnitWaypointBehavior()).isMovingFromStopped() && this.isVisible()) { if (JThrowable.pending !== null) break;
                jnn(SecondaryPlayerQueueFactory.getInstance()).add(this.moveSoundInterface); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "move", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    allStop(): void {
        if (JThrowable.pending !== null) return;
        let velocityProperties: VelocityProperties | null = jnp(this.getVehicleProperties()).getVelocityProperties(); if (JThrowable.pending !== null) return;
        jnp(velocityProperties!.getVelocityXBasicDecimalP()).setint(0); if (JThrowable.pending !== null) return;
        jnp(velocityProperties!.getVelocityYBasicDecimalP()).setint(0); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        if (this.isVisible()) { if (JThrowable.pending !== null) return;
            super.paint(graphics); if (JThrowable.pending !== null) return;
            let viewPosition: ViewPositionBase | null = this.getViewPosition(); if (JThrowable.pending !== null) return;
            let viewX: i32 = viewPosition!.getX(); if (JThrowable.pending !== null) return;
            let viewY: i32 = viewPosition!.getY(); if (JThrowable.pending !== null) return;
            this.decalAnimation!.paintXY(graphics, viewX, viewY); if (JThrowable.pending !== null) return;
            this.rangeAnimation!.paintXY(graphics, viewX, viewY); if (JThrowable.pending !== null) return;
            this.sensorRangeAnimation!.paintXY(graphics, viewX, viewY); if (JThrowable.pending !== null) return;
            this.damageFloatersPaintableInterface!.paint(graphics); if (JThrowable.pending !== null) return;
            this.healthBar!.paint(graphics); if (JThrowable.pending !== null) return;
            this.captionAnimationHelper!.paintXY(graphics, viewX, viewY); if (JThrowable.pending !== null) return;
            this.pathAnimation!.paintXY(graphics, viewX, viewY); if (JThrowable.pending !== null) return;
            this.resourceAnimation!.paintXY(graphics, viewX, viewY); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    onBuildingEvent(event: RTSLayerEvent | null): void {
        if (JThrowable.pending !== null) return;
        let buildingLayer: BuildingLayer | null = changetype<BuildingLayer | null>(event!.getRtsLayer()); if (JThrowable.pending !== null) return;
        jnp(this.getUnitWaypointBehavior()).moveAwayFromBuilding(buildingLayer); if (JThrowable.pending !== null) return;
    }
    

    getVehicleProperties(): VehicleProperties | null {
        return this.vehicleProperties;
    }
    

    damage(damage: i32, damageType: i32): void {
        if (JThrowable.pending !== null) return;
        super.damage(damage, damageType); if (JThrowable.pending !== null) return;
        this.damageFloaters!.add(damage); if (JThrowable.pending !== null) return;
        if (damage > 0) {
            jnp(this.getHealthInterface()).damage(damage); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getDamage(damageType: i32): i32 {
        return 0;
    }
    

    setDestroyed(destroyed: bool): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(this.commonStrings!.START, this, "setDestroyed"); if (JThrowable.pending !== null) return;
        super.setDestroyed(destroyed); if (JThrowable.pending !== null) return;
        if (this.isDestroyed()) { if (JThrowable.pending !== null) return;
            jnp<WaypointEventHandler | null>(WaypointEventHandlerFactory.getInstance1(JArrays.get(this.getGroupInterface(), 0))).removeListener(this.getUnitWaypointBehavior()); if (JThrowable.pending !== null) return;
            jnp<TrackingEventHandler | null>(TrackingEventHandler.getInstance()).removeListener(this); if (JThrowable.pending !== null) return;
            jnp<BuildingEventHandler | null>(BuildingEventHandler.getInstance()).removeListener(this); if (JThrowable.pending !== null) return;
            if (!jnp(this.getHealthInterface()).isAlive()) { if (JThrowable.pending !== null) return;
                let damage: i32 = jnp(this.getHealthInterface()).getMaxHealth(); if (JThrowable.pending !== null) return;
                if (damage > 10) {
                    jnp<PlayerQueue | null>(SecondaryPlayerQueueFactory.getInstance()).add(ExplosionBasicSound.getInstance()); if (JThrowable.pending !== null) return;
                    if (damage < 100) {
                        this.shakeListener!.onSmallShakeEvent(); if (JThrowable.pending !== null) return;
                        this.vibration!.vibrate(this.duration, 0, 0); if (JThrowable.pending !== null) return;
                    } else if (damage < 1000) {
                        this.shakeListener!.onMediumShakeEvent(); if (JThrowable.pending !== null) return;
                        this.vibration!.vibrate(this.duration * 2, 0, 0); if (JThrowable.pending !== null) return;
                    } else if (damage < 3000) {
                        this.shakeListener!.onLargeShakeEvent(); if (JThrowable.pending !== null) return;
                        this.vibration!.vibrate(this.duration * 4, 0, 0); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getLoad(): i32 {
        return this.resourceLoad;
    }
    

    clearResourceAnimation(): void {
        if (JThrowable.pending !== null) return;
        { const jt = changetype<IndexedAnimation | null>(jnp<NullIndexedAnimationFactory | null>(NullIndexedAnimationFactory.getFactoryInstance()).getInstance1(0)); if (JThrowable.pending !== null) return; this.resourceAnimation = jt; }; if (JThrowable.pending !== null) return;
    }
    

    setLoad(resource: i32): void {
        if (JThrowable.pending !== null) return;
        if (resource > 0) {
            this.resourceAnimation = this.initResourceAnimation;
        } else {
            this.clearResourceAnimation(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.resourceLoad = resource;
    }
    

    addLoad(resource: i32): void {
        if (JThrowable.pending !== null) return;
        this.resourceLoad += resource;
    }
    

    handleCost(ownerLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        if (this.getLoad() > 0) { if (JThrowable.pending !== null) return;
            this.CAPITAL_EVENT!.setValue(this.getLoad()); if (JThrowable.pending !== null) return;
            jnp<CapitalEventHandler | null>(CapitalEventHandlerFactory.getInstance1(JArrays.get(ownerLayer!.getGroupInterface(), 0))).fireEvent(this.CAPITAL_EVENT); if (JThrowable.pending !== null) return;
            this.setLoad(0); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    createHudPaintable(): SelectionHudPaintable | null {
        if (JThrowable.pending !== null) return null;
        let rtsLayerHudPaintable: RTSLayerHudPaintable | null = RTSLayerHudPaintable.getInstance(); if (JThrowable.pending !== null) return null;
        rtsLayerHudPaintable!.setBasicColorP(this.allBinaryGameLayerManagerP!.getForegroundBasicColor()); if (JThrowable.pending !== null) return null;
        rtsLayerHudPaintable!.setRtsLayer(this); if (JThrowable.pending !== null) return null;
        return rtsLayerHudPaintable;
    }
    

    getHudPaintable(): SelectionHudPaintable | null {
        if (JThrowable.pending !== null) return null;
        let rtsLayerHudPaintable: RTSLayerHudPaintable | null = RTSLayerHudPaintable.getInstance(); if (JThrowable.pending !== null) return null;
        return rtsLayerHudPaintable;
    }
    

    getType(): i32 {
        return 1;
    }
    

    static getStaticType(): i32 {
        return 1;
    }
    

    getUnitWaypointBehavior(): UnitWaypointBehavior | null {
        if (JThrowable.pending !== null) return null;
        return changetype<UnitWaypointBehavior | null>(this.getWaypointBehavior());
    }
    

    getTrackingEvent(): TrackingEvent | null {
        return this.trackingEvent;
    }
    

    getCaptionAnimationHelper(): CaptionAnimationHelperBase | null {
        return this.captionAnimationHelper;
    }
    

    isSelfUpgradeable(): bool {
        return false;
    }
    

    getMaxResourceLoad(): i16 {
        return this.maxResourceLoad;
    }
    

    static getPartialpositionlist(): BasicArrayList | null {
        return UnitLayer.partialPositionList;
    }
}

