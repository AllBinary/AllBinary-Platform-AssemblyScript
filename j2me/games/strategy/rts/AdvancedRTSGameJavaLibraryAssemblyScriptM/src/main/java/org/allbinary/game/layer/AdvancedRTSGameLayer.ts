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
// package org.allbinary.game.layer
// import javax.microedition.lcdui.Canvas
// import org.allbinary.animation.AnimationInterfaceFactoryInterface
// import org.allbinary.animation.NullAnimationFactory
// import org.allbinary.animation.NullIndexedAnimationFactory
// import org.allbinary.animation.ProceduralAnimationInterfaceFactoryInterface
// import org.allbinary.animation.transition.shake.ShakeAnimationListener
// import org.allbinary.direction.Direction
// import org.allbinary.direction.DirectionFactory
// import org.allbinary.game.GameTypeFactory
// import org.allbinary.game.combat.destroy.event.DestroyedEvent
// import org.allbinary.game.combat.destroy.event.DestroyedEventHandler
// import org.allbinary.game.combat.destroy.event.DestroyedEventListenerInterface
// import org.allbinary.game.health.Health
// import org.allbinary.game.identification.Group
// import org.allbinary.game.identification.GroupFactory
// import org.allbinary.game.input.event.GameKeyEventFactory
// import org.allbinary.game.input.form.NullRTSFormInputFactory
// import org.allbinary.game.input.form.RTSFormInput
// import org.allbinary.game.layer.building.event.BuildingEventHandler
// import org.allbinary.game.layer.waypoint.Waypoint2LogHelper
// import org.allbinary.game.layer.waypoint.Waypoint2SelectedLogHelper
// import org.allbinary.game.layer.waypoint.WaypointBase
// import org.allbinary.game.layer.waypoint.WaypointLogHelper
// import org.allbinary.game.layer.waypoint.WaypointRunnableLogHelper
// import org.allbinary.game.layer.waypoint.WaypointRunnableSelectedLogHelper
// import org.allbinary.game.layer.waypoint.WaypointSelectedLogHelper
// import org.allbinary.game.multiplayer.layer.RemoteInfo
// import org.allbinary.game.tick.NullTickable
// import org.allbinary.game.tick.TickableInterface
// import org.allbinary.game.view.TileLayerPositionIntoViewPosition
// import org.allbinary.graphics.Rectangle
// import org.allbinary.graphics.RectangleFactory
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.math.AngleInfo
// import org.allbinary.math.FrameUtil
// import org.allbinary.media.AllBinaryVibrationME
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface
// import org.allbinary.media.graphics.geography.map.GeographicMapDirectionUtil
// import org.allbinary.util.BasicArrayList
// import org.allbinary.view.ViewPositionBase

@global export class AdvancedRTSGameLayer extends RTSLayer implements DestroyedEventListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.AdvancedRTSGameLayer";
    }
    shakeListener: ShakeAnimationListener | null = null;
    vibration: AllBinaryVibrationME | null = null;
    duration: i32 = 0;
    parentLayer: PathFindingLayerInterface | null = null;
    waypointBehaviorBase: TickableInterface | null = null;

    jfields_AdvancedRTSGameLayer(): void {
    
    
    
    this.parentLayer = NullPathFindingLayer.NULL_PATH_FINDING_LAYER;
    this.waypointBehaviorBase = NullTickable.getInstance();
    }
    

    static createSimulated(): AdvancedRTSGameLayer | null {
        if (JThrowable.pending !== null) return null;
        let nullAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null = NullAnimationFactory.getFactoryInstance(); if (JThrowable.pending !== null) return null;
        let nullIndexedAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null = NullIndexedAnimationFactory.getFactoryInstance(); if (JThrowable.pending !== null) return null;
        return new AdvancedRTSGameLayer().jinit_AdvancedRTSGameLayer_18(RemoteInfo.REMOTE_INFO, NullPathFindingLayer.NULL_PATH_FINDING_LAYER, AdvancedRTSProperties.createPropertiesSimulated(), jnp<GroupFactory | null>(GroupFactory.getInstance()).NULL_GROUP_ARRAY, jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, Health.NULL_HEALTH, NullRTSFormInputFactory.getInstance(), nullAnimationInterfaceFactoryInterface, nullIndexedAnimationInterfaceFactoryInterface, nullAnimationInterfaceFactoryInterface, nullAnimationInterfaceFactoryInterface, nullIndexedAnimationInterfaceFactoryInterface, NullIndexedAnimationFactory.getFactoryInstance(), RectangleFactory.SINGLETON, 0, 0, new TileLayerPositionIntoViewPosition().jinit_TileLayerPositionIntoViewPosition_0());
    }
    

    jinit_AdvancedRTSGameLayer_18(remoteInfo: RemoteInfo | null, parentLayer: PathFindingLayerInterface | null, advancedRTSProperties: AdvancedRTSProperties | null, groupInterface: StaticArray<Group | null> | null, rootName: string | null, name: string | null, healthInterface: Health | null, rtsFormInput: RTSFormInput | null, animationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, emptyAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, baseAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, buildAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, verticleBuildAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, proceduralAnimationInterfaceFactoryInterface: ProceduralAnimationInterfaceFactoryInterface | null, rectangle: Rectangle | null, x: i32, y: i32, viewPosition: ViewPositionBase | null): AdvancedRTSGameLayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_RTSLayer_16(remoteInfo, groupInterface, rootName, name, healthInterface, rtsFormInput, animationInterfaceFactoryInterface, emptyAnimationInterfaceFactoryInterface, baseAnimationInterfaceFactoryInterface, buildAnimationInterfaceFactoryInterface, verticleBuildAnimationInterfaceFactoryInterface, proceduralAnimationInterfaceFactoryInterface, rectangle, x, y, viewPosition);
        this.jfields_AdvancedRTSGameLayer();
        this.setVisible(false); if (JThrowable.pending !== null) return this;
        this.setWaypointBehavior(new WaypointBehaviorBase().jinit_WaypointBehaviorBase_0()); if (JThrowable.pending !== null) return this;
        this.shakeListener = advancedRTSProperties!.shakeListener;
        this.vibration = advancedRTSProperties!.vibration;
        this.duration = advancedRTSProperties!.duration;
        this.setParentLayer(parentLayer); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    updateWaypointBehavior(geographicMapInterface: BasicGeographicMap | null): void {
        if (JThrowable.pending !== null) return;
        super.updateWaypointBehavior(geographicMapInterface); if (JThrowable.pending !== null) return;
        jnp(jnp(this.getWaypointBehavior()).getWaypoint()).setAllBinaryGameLayerManager(this.allBinaryGameLayerManagerP); if (JThrowable.pending !== null) return;
    }
    

    initVisibility(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let advancedRTSPlayerLayerInterface: AdvancedRTSPlayerLayerInterface | null = changetype<AdvancedRTSPlayerLayerInterface | null>(rtsPlayerLayerInterface);
        if (advancedRTSPlayerLayerInterface!.isLocalPlayer() || advancedRTSPlayerLayerInterface!.getGameType() == jnp<GameTypeFactory | null>(GameTypeFactory.getInstance()).BOT) { if (JThrowable.pending !== null) return;
            this.setVisible(true); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            this.setVisible(false); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    construct(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        super.construct(rtsPlayerLayerInterface); if (JThrowable.pending !== null) return;
        this.initVisibility(rtsPlayerLayerInterface); if (JThrowable.pending !== null) return;
        jnp<BuildingEventHandler | null>(BuildingEventHandler.getInstance()).addListenerInterface(jnp(this.getWaypointBehavior()).getWaypoint()); if (JThrowable.pending !== null) return;
    }
    

    setDestroyed(destroyed: bool): void {
        if (JThrowable.pending !== null) return;
        super.setDestroyed(destroyed); if (JThrowable.pending !== null) return;
        if (this.isDestroyed()) { if (JThrowable.pending !== null) return;
            jnp<BuildingEventHandler | null>(BuildingEventHandler.getInstance()).removeListener(jnp(this.getWaypointBehavior()).getWaypoint()); if (JThrowable.pending !== null) return;
            jnp<BuildingEventHandler | null>(BuildingEventHandler.getInstance()).removeListener(this); if (JThrowable.pending !== null) return;
            jnp<DestroyedEventHandler | null>(DestroyedEventHandler.getInstance()).addListener(this); if (JThrowable.pending !== null) return;
            jnp<RTSLayerUtil | null>(RTSLayerUtil.getInstance()).destroyAndClear(jnp(this.getWaypointBehavior()).getOwnedWaypointList()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getParentLayer(): PathFindingLayerInterface | null {
        return this.parentLayer;
    }
    

    setParentLayer(parentLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.parentLayer = parentLayer;
    }
    

    getWaypointBehavior(): WaypointBehaviorBase | null {
        return changetype<WaypointBehaviorBase | null>(this.waypointBehaviorBase);
    }
    

    setWaypointBehavior(unitWaypointHelper: WaypointBehaviorBase | null): void {
        if (JThrowable.pending !== null) return;
        this.waypointBehaviorBase = unitWaypointHelper;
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
        if (JThrowable.pending !== null) return false;
        if (changetype<Object | null>(this.parentLayer) != changetype<Object | null>(NullPathFindingLayer.NULL_PATH_FINDING_LAYER)) {
            let parentAdvancedRTSGameLayer: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(this.parentLayer);
            if (parentAdvancedRTSGameLayer!.getType() != 1) { if (JThrowable.pending !== null) return false;
                return true;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isWaypointListEmptyOrOnlyTargets(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.getType() != 1) { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    buildingChase(allbinaryLayer: AllBinaryLayer | null, cellPosition: GeographicMapCellPosition | null): bool {
        if (JThrowable.pending !== null) return false;
        let geographicMapCellPosition: GeographicMapCellPosition | null = this.getCurrentGeographicMapCellPosition(); if (JThrowable.pending !== null) return false;
        let buildingDirection: Direction | null = jnp<GeographicMapDirectionUtil | null>(GeographicMapDirectionUtil.getInstance()).getDirectionFromCellPositionToAdjacentCellPosition(geographicMapCellPosition, cellPosition); if (JThrowable.pending !== null) return false;
        let angleInfo: AngleInfo | null = jnp(this.getRotationAnimationInterface()).getAngleInfoP(); if (JThrowable.pending !== null) return false;
        let angle: i32 = jnp<FrameUtil | null>(FrameUtil.getInstance()).adjustAngleToFrameAngle((<i32>((<i32>(angleInfo!.getAngle())))) + 90); if (JThrowable.pending !== null) return false;
        let gameKeyEventFactory: GameKeyEventFactory | null = GameKeyEventFactory.getInstance(); if (JThrowable.pending !== null) return false;
        if (buildingDirection == jnp<DirectionFactory | null>(DirectionFactory.getInstance()).UP) { if (JThrowable.pending !== null) return false;
            this.rtsLayer2LogHelper!.buildingAbove(this); if (JThrowable.pending !== null) return false;
            if (angle > 180 && angle < 360) {
                this.rtsLayer2LogHelper!.buildingChaseLeft(this, angle); if (JThrowable.pending !== null) return false;
                jnp(this.getGameKeyEventList()).add(gameKeyEventFactory!.getInstanceForKey(this, Canvas.LEFT)); if (JThrowable.pending !== null) return false;
                if (angle <= 190) {
                    return true;
                }
            } else {
                this.rtsLayer2LogHelper!.buildingChaseRight(this, angle); if (JThrowable.pending !== null) return false;
                jnp(this.getGameKeyEventList()).add(gameKeyEventFactory!.getInstanceForKey(this, Canvas.RIGHT)); if (JThrowable.pending !== null) return false;
                if (angle >= 170) {
                    return true;
                }
            } if (JThrowable.pending !== null) return false;
        } else { if (JThrowable.pending !== null) return false; if (buildingDirection == jnp<DirectionFactory | null>(DirectionFactory.getInstance()).DOWN) { if (JThrowable.pending !== null) return false;
            this.rtsLayer2LogHelper!.buildingDown(this); if (JThrowable.pending !== null) return false;
            if (angle > 180 && angle < 360) {
                this.rtsLayer2LogHelper!.buildingChaseLeft(this, angle); if (JThrowable.pending !== null) return false;
                jnp(this.getGameKeyEventList()).add(gameKeyEventFactory!.getInstanceForKey(this, Canvas.RIGHT)); if (JThrowable.pending !== null) return false;
                if (angle > 315) {
                    return true;
                }
            } else {
                this.rtsLayer2LogHelper!.buildingChaseRight(this, angle); if (JThrowable.pending !== null) return false;
                jnp(this.getGameKeyEventList()).add(gameKeyEventFactory!.getInstanceForKey(this, Canvas.LEFT)); if (JThrowable.pending !== null) return false;
                if (angle < 45) {
                    return true;
                }
            } if (JThrowable.pending !== null) return false;
        } else { if (JThrowable.pending !== null) return false; if (buildingDirection == jnp<DirectionFactory | null>(DirectionFactory.getInstance()).LEFT) { if (JThrowable.pending !== null) return false;
            this.rtsLayer2LogHelper!.buildingLeft(); if (JThrowable.pending !== null) return false;
            if (angle > 90 && angle < 270) {
                this.rtsLayer2LogHelper!.buildingChaseDown(this, angle); if (JThrowable.pending !== null) return false;
                jnp(this.getGameKeyEventList()).add(gameKeyEventFactory!.getInstanceForKey(this, Canvas.LEFT)); if (JThrowable.pending !== null) return false;
                if (angle < 135) {
                    return true;
                }
            } else {
                this.rtsLayer2LogHelper!.buildingChaseUp(this, angle); if (JThrowable.pending !== null) return false;
                jnp(this.getGameKeyEventList()).add(gameKeyEventFactory!.getInstanceForKey(this, Canvas.RIGHT)); if (JThrowable.pending !== null) return false;
                if (angle > 45) {
                    return true;
                }
            } if (JThrowable.pending !== null) return false;
        } else { if (JThrowable.pending !== null) return false; if (buildingDirection == jnp<DirectionFactory | null>(DirectionFactory.getInstance()).RIGHT) { if (JThrowable.pending !== null) return false;
            this.rtsLayer2LogHelper!.buildingRight(); if (JThrowable.pending !== null) return false;
            if (angle > 90 && angle < 270) {
                this.rtsLayer2LogHelper!.buildingChaseDown(this, angle); if (JThrowable.pending !== null) return false;
                jnp(this.getGameKeyEventList()).add(gameKeyEventFactory!.getInstanceForKey(this, Canvas.RIGHT)); if (JThrowable.pending !== null) return false;
                if (angle > 225) {
                    return true;
                }
            } else {
                this.rtsLayer2LogHelper!.buildingChaseUp(this, angle); if (JThrowable.pending !== null) return false;
                jnp(this.getGameKeyEventList()).add(gameKeyEventFactory!.getInstanceForKey(this, Canvas.LEFT)); if (JThrowable.pending !== null) return false;
                if (angle < 315 && angle > 180) {
                    return true;
                }
            } if (JThrowable.pending !== null) return false;
        } else { if (JThrowable.pending !== null) return false;
            return true;
        } } } } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getSurroundingGeographicMapCellPositionList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(this.allBinaryGameLayerManagerP);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return null;
        this.geographicMapCellPositionAreaBase!.update(geographicMapInterface); if (JThrowable.pending !== null) return null;
        return this.geographicMapCellPositionAreaBase!.getSurroundingGeographicMapCellPositionList();
    }
    

    setSelected(selected: bool): void {
        if (JThrowable.pending !== null) return;
        super.setSelected(selected); if (JThrowable.pending !== null) return;
        if (this.debug) {
            if (selected) {
                { const jt = WaypointSelectedLogHelper.getInstance(); if (JThrowable.pending !== null) return; this.waypointLogHelperP = jt; }; if (JThrowable.pending !== null) return;
                { const jt = Waypoint2SelectedLogHelper.getInstance(); if (JThrowable.pending !== null) return; this.waypoint2LogHelperP = jt; }; if (JThrowable.pending !== null) return;
                { const jt = WaypointRunnableSelectedLogHelper.getInstance(); if (JThrowable.pending !== null) return; this.waypointRunnableLogHelperP = jt; }; if (JThrowable.pending !== null) return;
            } else {
                { const jt = WaypointLogHelper.getInstance(); if (JThrowable.pending !== null) return; this.waypointLogHelperP = jt; }; if (JThrowable.pending !== null) return;
                { const jt = Waypoint2LogHelper.getInstance(); if (JThrowable.pending !== null) return; this.waypoint2LogHelperP = jt; }; if (JThrowable.pending !== null) return;
                { const jt = WaypointRunnableLogHelper.getInstance(); if (JThrowable.pending !== null) return; this.waypointRunnableLogHelperP = jt; }; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    onDestroyed(destroyedEvent: DestroyedEvent | null): void {
        if (JThrowable.pending !== null) return;
        do {
            let layerInterface: AllBinaryLayer | null = jnn(destroyedEvent).getLayerInterface(); if (JThrowable.pending !== null) break;
            if (layerInterface == this) {
                jnn(DestroyedEventHandler.getInstance()).removeListener(this); if (JThrowable.pending !== null) break;
                let waypoint: WaypointBase | null = changetype<WaypointBase | null>(jnn(this.getWaypointBehavior()).getWaypoint()); if (JThrowable.pending !== null) break;
                jnn(waypoint).reset(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "onDestroyed", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

