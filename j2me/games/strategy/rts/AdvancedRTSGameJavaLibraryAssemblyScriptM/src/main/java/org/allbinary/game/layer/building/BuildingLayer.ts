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
// package org.allbinary.game.layer.building
// import javax.microedition.lcdui.Graphics
// import org.allbinary.ag.weapon.media.audio.ExplosionBasicSound
// import org.allbinary.animation.NullAnimationFactory
// import org.allbinary.animation.NullIndexedAnimationFactory
// import org.allbinary.game.identification.GroupFactory
// import org.allbinary.game.input.form.NullRTSFormInputFactory
// import org.allbinary.game.input.form.RTSFormInput
// import org.allbinary.game.input.form.VisibleCellPositionsSingleton
// import org.allbinary.game.layer.AdvancedRTSGameLayer
// import org.allbinary.game.layer.AdvancedRTSPlayerLayerInterface
// import org.allbinary.game.layer.AdvancedRTSProperties
// import org.allbinary.game.layer.CollidableRTSBehavior
// import org.allbinary.game.layer.RTSLayerUtil
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.game.layer.SelectionHudPaintable
// import org.allbinary.game.layer.waypoint.Waypoint
// import org.allbinary.game.view.TileLayerPositionIntoViewPosition
// import org.allbinary.graphics.RectangleFactory
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.animation.AnimationInterfaceFactoryInterface
// import org.allbinary.animation.ProceduralAnimationInterfaceFactoryInterface
// import org.allbinary.animation.RotationAnimationInterfaceCompositeInterface
// import org.allbinary.direction.Direction
// import org.allbinary.direction.DirectionFactory
// import org.allbinary.game.combat.damage.DamageFloaters
// import org.allbinary.game.health.Health
// import org.allbinary.game.identification.Group
// import org.allbinary.game.layer.GeographicMapCellPositionAreaBase
// import org.allbinary.game.layer.NullPathFindingLayer
// import org.allbinary.game.tracking.TrackingEvent
// import org.allbinary.game.tracking.TrackingEventHandler
// import org.allbinary.game.tracking.TrackingEventListenerInterface
// import org.allbinary.graphics.Rectangle
// import org.allbinary.graphics.paint.Paintable
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.media.audio.SecondaryPlayerQueueFactory
// import org.allbinary.media.audio.SelectSound
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapDirectionUtil
// import org.allbinary.media.graphics.geography.map.drop.DropCellPositionHistory
// import org.allbinary.time.TimeDelayHelper
// import org.allbinary.util.BasicArrayListS
// import org.allbinary.game.multiplayer.layer.RemoteInfo
// import org.allbinary.util.ABHashtable
// import org.allbinary.animation.RotationAnimation

@global export class BuildingLayer extends AdvancedRTSGameLayer implements RotationAnimationInterfaceCompositeInterface, TrackingEventListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.building.BuildingLayer";
    }
    buildingLevelCost: i32 = 0;
    productivity: i32 = 0;
    efficiency: i32 = 0;
    efficiencyPerLevel: i32 = 0;
    trackingEvent: TrackingEvent | null = null;
    damageFloaters: DamageFloaters | null = null;
    damageFloatersPaintableInterface: Paintable | null = null;
    healthBar: Paintable | null = null;
    pathsHashtable: ABHashtable | null = null;
    local: bool = false;
    timeDelayHelper: TimeDelayHelper | null = null;

    jfields_BuildingLayer(): void {
    this.buildingLevelCost = 0;
    this.productivity = 0;
    
    
    
    
    
    
    
    this.local = false;
    this.timeDelayHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(3000);
    }
    

    static createSimulated(): BuildingLayer | null {
        let nullAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null = NullAnimationFactory.getFactoryInstance(); if (JThrowable.pending !== null) return null;
        let nullIndexedAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null = NullIndexedAnimationFactory.getFactoryInstance(); if (JThrowable.pending !== null) return null;
        return new BuildingLayer().jinit_BuildingLayer_17(RemoteInfo.REMOTE_INFO, SimulatedBuildingPropertiesFactory.getInstance(), AdvancedRTSProperties.createPropertiesSimulated(), GroupFactory.getInstance()!.NULL_GROUP_ARRAY, StringUtil.getInstance()!.EMPTY_STRING, StringUtil.getInstance()!.EMPTY_STRING, Health.NULL_HEALTH, NullRTSFormInputFactory.getInstance(), nullAnimationInterfaceFactoryInterface, nullIndexedAnimationInterfaceFactoryInterface, nullAnimationInterfaceFactoryInterface, nullAnimationInterfaceFactoryInterface, nullIndexedAnimationInterfaceFactoryInterface, NullIndexedAnimationFactory.getFactoryInstance(), RectangleFactory.SINGLETON, 0, 0);
    }
    

    jinit_BuildingLayer_17(remoteInfo: RemoteInfo | null, buildingPropertiesFactory: BuildingPropertiesFactory | null, advancedRTSProperties: AdvancedRTSProperties | null, groupInterface: StaticArray<Group | null> | null, rootName: string | null, name: string | null, healthInterface: Health | null, rtsFormInput: RTSFormInput | null, animationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, emptyAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, baseAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, buildAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, verticleBuildAnimationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, proceduralAnimationInterfaceFactoryInterface: ProceduralAnimationInterfaceFactoryInterface | null, rectangle: Rectangle | null, x: i32, y: i32): BuildingLayer {
        super.jinit_AdvancedRTSGameLayer_18(remoteInfo, NullPathFindingLayer.NULL_PATH_FINDING_LAYER, advancedRTSProperties, groupInterface, rootName, name, healthInterface, rtsFormInput, animationInterfaceFactoryInterface, emptyAnimationInterfaceFactoryInterface, baseAnimationInterfaceFactoryInterface, buildAnimationInterfaceFactoryInterface, verticleBuildAnimationInterfaceFactoryInterface, proceduralAnimationInterfaceFactoryInterface, rectangle, x, y, new TileLayerPositionIntoViewPosition().jinit_TileLayerPositionIntoViewPosition_0());
        this.jfields_BuildingLayer();
        this.setCollidableInferface(new CollidableRTSBehavior().jinit_CollidableRTSBehavior_1(true)); if (JThrowable.pending !== null) return this;
        this.getWaypointBehavior()!.setWaypoint(new Waypoint().jinit_Waypoint_2(this, SelectSound.getInstance())); if (JThrowable.pending !== null) return this;
        this.damageFloaters = buildingPropertiesFactory!.getDamageFloaters(this); if (JThrowable.pending !== null) return this;
        this.damageFloatersPaintableInterface = buildingPropertiesFactory!.damageFloatersPaintableInterface;
        this.healthBar = buildingPropertiesFactory!.getHealthBar(this); if (JThrowable.pending !== null) return this;
        this.pathsHashtable = buildingPropertiesFactory!.getHashtable(); if (JThrowable.pending !== null) return this;
        this.setMaxLevel(30); if (JThrowable.pending !== null) return this;
        this.setProductivity(1); if (JThrowable.pending !== null) return this;
        this.setEfficiency(this.calculateEfficiency()); if (JThrowable.pending !== null) return this;
        this.efficiencyPerLevel = buildingPropertiesFactory!.getEfficiencyPerLevel(this); if (JThrowable.pending !== null) return this;
        this.efficiency = this.efficiencyPerLevel;
        this.generateMoveOutOfBuildAreaPaths(); if (JThrowable.pending !== null) return this;
        this.trackingEvent = buildingPropertiesFactory!.getTrackingEvent(this); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    initVisibility(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null): void {
        let advancedRTSPlayerLayerInterface: AdvancedRTSPlayerLayerInterface | null = changetype<AdvancedRTSPlayerLayerInterface | null>(rtsPlayerLayerInterface);
        if (advancedRTSPlayerLayerInterface!.isLocalPlayer()) {
            this.local = true;
            this.addVisibility(); if (JThrowable.pending !== null) return;
        } else {
            this.local = false;
        } if (JThrowable.pending !== null) return;
        super.initVisibility(rtsPlayerLayerInterface); if (JThrowable.pending !== null) return;
    }
    

    construct(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null): void {
        super.construct(rtsPlayerLayerInterface); if (JThrowable.pending !== null) return;
        TrackingEventHandler.getInstance()!.addListenerInterface(this); if (JThrowable.pending !== null) return;
    }
    

    onMovement(trackingEvent: TrackingEvent | null): void {
        do {
            let layerInterface: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(trackingEvent!.getLayerInterface()); if (JThrowable.pending !== null) break;
            if (layerInterface!.getGroupInterface()![0] != this.getGroupInterface()![0]) {
                layerInterface!.onMovementFound(this.trackingEvent); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "onMovement", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processBuiltTick(allBinaryLayerManager: AllBinaryLayerManager | null): void {
        if (this.getHealthInterface()!.isDamaged()) {
            this.setAnimationInterface(this.destroyAnimationInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (!this.getHealthInterface()!.isAlive()) {
            if (this.isReadyForExplosion()) {
                let currentFrame: i32 = this.destroyAnimationInterface!.getFrame(); if (JThrowable.pending !== null) return;
                let size: i32 = this.destroyAnimationInterface!.getSize() - 1; if (JThrowable.pending !== null) return;
                if (currentFrame == size && !this.timeDelayHelper!.isTimeTNT()) {
                    if (!this.getHealthInterface()!.isAlive()) {
                        this.setDestroyed(true); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } else {
                    this.destroyAnimationInterface!.nextFrame(); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } else {
                this.setAnimationInterface(this.destroyAnimationInterface); if (JThrowable.pending !== null) return;
                SecondaryPlayerQueueFactory.getInstance()!.add(ExplosionBasicSound.getInstance()); if (JThrowable.pending !== null) return;
                this.shakeListener!.onSmallShakeEvent(); if (JThrowable.pending !== null) return;
                this.vibration!.vibrate(this.duration, 0, 0); if (JThrowable.pending !== null) return;
                this.timeDelayHelper!.setStartTimeTNT(); if (JThrowable.pending !== null) return;
                this.setReadyForExplosion(true); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else {
            super.processBuiltTick(allBinaryLayerManager); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.indexedButShouldBeRotationAnimationInterface!.nextFrame(); if (JThrowable.pending !== null) return;
    }
    

    calculateEfficiency(): i32 {
        return this.efficiencyPerLevel;
    }
    

    getCost(): i32 {
        let total: i64 = RTSLayerUtil.getInstance()!.getCostExponential((<i64>((this.getLevel() * this.getBuildingLevelCost())))); if (JThrowable.pending !== null) return 0;
        return (<i32>(total));
    }
    

    getDowngradeCost(): i32 {
        let downgradeCost: i64 = RTSLayerUtil.getInstance()!.getCostExponential((<i64>(((this.getLevel() - 1) * this.getBuildingLevelCost())))); if (JThrowable.pending !== null) return 0;
        this.logUtil!.putF(jstr("Cost: ") + jstr(downgradeCost), this, "getDowngradeCost"); if (JThrowable.pending !== null) return 0;
        return (<i32>(downgradeCost)) * 9 / 10;
    }
    

    getUpgradeCost(): i32 {
        let upgradeCost: i64 = RTSLayerUtil.getInstance()!.getCostExponential((<i64>(((this.getLevel() + 1) * this.getBuildingLevelCost())))); if (JThrowable.pending !== null) return 0;
        return (<i32>(upgradeCost));
    }
    

    downgrade(): void {
        super.downgrade(); if (JThrowable.pending !== null) return;
        this.setProductivity(this.getProductivity() - 1); if (JThrowable.pending !== null) return;
        this.setEfficiency(this.getEfficiency() - this.calculateEfficiency()); if (JThrowable.pending !== null) return;
        this.getHealthInterface()!.setMaxHealth(this.getHealthInterface()!.getMaxHealth() - ((this.getLevel() + 1) * 100)); if (JThrowable.pending !== null) return;
    }
    

    upgrade(): void {
        super.upgrade(); if (JThrowable.pending !== null) return;
        this.setProductivity(this.getProductivity() + 1); if (JThrowable.pending !== null) return;
        this.setEfficiency(this.getEfficiency() + this.calculateEfficiency()); if (JThrowable.pending !== null) return;
        this.getHealthInterface()!.setMaxHealth(this.getHealthInterface()!.getMaxHealth() + (this.getLevel() * 100)); if (JThrowable.pending !== null) return;
    }
    

    getBuildingLevelCost(): i32 {
        return this.buildingLevelCost;
    }
    

    setBuildingLevelCost(buildingLevelCost: i32): void {
        this.buildingLevelCost = buildingLevelCost;
    }
    

    getProductivity(): i32 {
        return this.productivity;
    }
    

    setProductivity(productivity: i32): void {
        this.productivity = productivity;
    }
    

    getEfficiency(): i32 {
        return this.efficiency;
    }
    

    setEfficiency(efficiency: i32): void {
        this.efficiency = efficiency;
    }
    

    generateMoveOutOfBuildAreaPaths(): void {
        let occupyList: BasicArrayList | null = this.geographicMapCellPositionAreaBase!.getOccupyingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return;
        let surroundList: BasicArrayList | null = this.geographicMapCellPositionAreaBase!.getSurroundingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return;
        let NO_DIRECTION: Direction | null = DirectionFactory.getInstance()!.NO_DIRECTION; if (JThrowable.pending !== null) return;
        let geographicMapDirectionUtil: GeographicMapDirectionUtil | null = GeographicMapDirectionUtil.getInstance(); if (JThrowable.pending !== null) return;
        let pathsList: BasicArrayList | null = null;
        let occupyGeographicMapCellPosition: GeographicMapCellPosition | null = null;
        let surroundGeographicMapCellPosition: GeographicMapCellPosition | null = null;
        let list: BasicArrayList | null = null;
        for (let index2: i32 = occupyList!.size() - 1; index2 >= 0; index2--) {
            pathsList = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return;
            occupyGeographicMapCellPosition = changetype<GeographicMapCellPosition | null>(occupyList!.get(index2)); if (JThrowable.pending !== null) return;
            for (let index: i32 = surroundList!.size() - 1; index >= 0; index--) {
                surroundGeographicMapCellPosition = changetype<GeographicMapCellPosition | null>(surroundList!.get(index)); if (JThrowable.pending !== null) return;
                if (geographicMapDirectionUtil!.getEightDirectionFromCellPositionToAdjacentCellPosition(surroundGeographicMapCellPosition, occupyGeographicMapCellPosition) != NO_DIRECTION) {
                    list = new BasicArrayListS().jinit_BasicArrayListS_1(1); if (JThrowable.pending !== null) return;
                    list!.add(surroundGeographicMapCellPosition); if (JThrowable.pending !== null) return;
                    pathsList!.add(list); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.pathsHashtable!.put(occupyGeographicMapCellPosition, pathsList); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getMoveOutOfBuildAreaPath(geographicMapCellPosition: GeographicMapCellPosition | null): BasicArrayList | null {
        let pathsList: BasicArrayList | null = changetype<BasicArrayList | null>(this.pathsHashtable!.get(geographicMapCellPosition)); if (JThrowable.pending !== null) return null;
        return pathsList;
    }
    

    getEndGeographicMapCellPositionList(): BasicArrayList | null {
        return this.geographicMapCellPositionAreaBase!.getSurroundingGeographicMapCellPositionList();
    }
    

    shouldHandleStartSameAsEnd(): bool {
        return false;
    }
    

    paint(graphics: Graphics | null): void {
        if (this.isVisible()) {
            super.paint(graphics); if (JThrowable.pending !== null) return;
            this.damageFloatersPaintableInterface!.paint(graphics); if (JThrowable.pending !== null) return;
            this.healthBar!.paint(graphics); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    damage(damage: i32, damageType: i32): void {
        super.damage(damage, damageType); if (JThrowable.pending !== null) return;
        this.damageFloaters!.add(damage); if (JThrowable.pending !== null) return;
        if (damage > 0) {
            this.getHealthInterface()!.damage(damage); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getDamage(damageType: i32): i32 {
        return 0;
    }
    

    addVisibility(): void {
        let geographicMapCellPositionArea: GeographicMapCellPositionAreaBase | null = this.geographicMapCellPositionAreaBase;
        let occupyList: BasicArrayList | null = geographicMapCellPositionArea!.getOccupyingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return;
        VisibleCellPositionsSingleton.getInstance()!.addStationaryCellPositions(occupyList); if (JThrowable.pending !== null) return;
        let surroundList: BasicArrayList | null = geographicMapCellPositionArea!.getSurroundingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return;
        VisibleCellPositionsSingleton.getInstance()!.addStationaryCellPositions(surroundList); if (JThrowable.pending !== null) return;
    }
    

    removeVisibility(): void {
        let occupyList: BasicArrayList | null = this.geographicMapCellPositionAreaBase!.getOccupyingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return;
        VisibleCellPositionsSingleton.getInstance()!.removeStationaryCellPositions(occupyList); if (JThrowable.pending !== null) return;
        let surroundList: BasicArrayList | null = this.geographicMapCellPositionAreaBase!.getSurroundingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return;
        VisibleCellPositionsSingleton.getInstance()!.removeStationaryCellPositions(surroundList); if (JThrowable.pending !== null) return;
    }
    

    setDestroyed(destroyed: bool): void {
        super.setDestroyed(destroyed); if (JThrowable.pending !== null) return;
        if (this.isDestroyed()) {
            DropCellPositionHistory.getInstance()!.removeAll(this); if (JThrowable.pending !== null) return;
            TrackingEventHandler.getInstance()!.removeListener(this); if (JThrowable.pending !== null) return;
            if (this.local) {
                this.removeVisibility(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            if (!this.getHealthInterface()!.isAlive()) {
                let damage: i32 = this.getHealthInterface()!.getMaxHealth(); if (JThrowable.pending !== null) return;
                if (damage > 10) {
                    SecondaryPlayerQueueFactory.getInstance()!.add(ExplosionBasicSound.getInstance()); if (JThrowable.pending !== null) return;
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
    

    createHudPaintable(): SelectionHudPaintable | null {
        let buildingInfoHudPaintable: BuildingInfoHudPaintable | null = BuildingInfoHudPaintable.getInstance(); if (JThrowable.pending !== null) return null;
        buildingInfoHudPaintable!.setBasicColorP(this.allBinaryGameLayerManagerP!.getForegroundBasicColor()); if (JThrowable.pending !== null) return null;
        buildingInfoHudPaintable!.setRtsLayer(this); if (JThrowable.pending !== null) return null;
        return buildingInfoHudPaintable;
    }
    

    getHudPaintable(): SelectionHudPaintable | null {
        let buildingInfoHudPaintable: BuildingInfoHudPaintable | null = BuildingInfoHudPaintable.getInstance(); if (JThrowable.pending !== null) return null;
        return buildingInfoHudPaintable;
    }
    

    getType(): i32 {
        return BuildingLayer.getStaticType();
    }
    

    static getStaticType(): i32 {
        return 2;
    }
    

    getRotationAnimationInterface(): RotationAnimation | null {
        return super.getRotationAnimationInterface();
    }
    

    setFrame(index: i32): void {
        super.setFrame(index); if (JThrowable.pending !== null) return;
    }
}

