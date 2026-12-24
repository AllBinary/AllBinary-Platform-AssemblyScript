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
// package org.allbinary.game.input.form
// import org.allbinary.game.input.RTSPlayerGameInput
// import org.allbinary.game.layer.DemoLockedWithCostLayerInterfaceFactoryInterface
// import org.allbinary.game.layer.GeographicMapCellPositionAreaBase
// import org.allbinary.game.layer.RTSGameStrings
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.game.layer.capital.Capital
// import org.allbinary.game.layer.item.LayerInterfaceFactoryImageItem
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.media.audio.BuildingSound
// import org.allbinary.util.BasicArrayList
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.logic.system.security.licensing.LockedFeatureNotificationUtil
// import org.allbinary.logic.system.security.licensing.LockedUtil
// import org.allbinary.game.identification.Group
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.hud.event.GameNotificationEvent
// import org.allbinary.game.layer.hud.event.GameNotificationEventHandler
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.media.audio.ErrorSound
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.drop.DropCellPositionHistory
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellTypeFactory

@global export class BuildingRTSFormInput extends RTSFormInput {

    jclassName(): string {
        return "org.allbinary.game.input.form.BuildingRTSFormInput";
    }
    isUnitProducer: bool = false;
    buildOnPathGameNotificationEvent: GameNotificationEvent | null = null;
    spotTakenGameNotificationEvent: GameNotificationEvent | null = null;
    selectBuildSpotGameNotificationEvent: GameNotificationEvent | null = null;
    roadCollisionGameNotificationEvent: GameNotificationEvent | null = null;
    noMoneyGameNotificationEvent: GameNotificationEvent | null = null;
    buildingCollisionGameNotificationEvent: GameNotificationEvent | null = null;
    structureToCloseCollisionGameNotificationEvent: GameNotificationEvent | null = null;
    buildingGameNotificationEvent: GameNotificationEvent | null = null;
    mapEdgeGameNotificationEvent: GameNotificationEvent | null = null;
    dropCellPositionHistory: DropCellPositionHistory | null = null;

    jfields_BuildingRTSFormInput(): void {
    
    
    
    
    
    
    
    
    
    
    this.dropCellPositionHistory = DropCellPositionHistory.getInstance();
    }
    

    jinit_BuildingRTSFormInput_2(groupInterface: StaticArray<Group | null> | null, isUnitProducer: bool): BuildingRTSFormInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_RTSFormInput_1(groupInterface);
        this.jfields_BuildingRTSFormInput();
        this.isUnitProducer = isUnitProducer;
        let smallIntegerSingletonFactory: SmallIntegerSingletonFactory | null = SmallIntegerSingletonFactory.getInstance(); if (JThrowable.pending !== null) return this;
        let basicColorFactory: BasicColorFactory | null = BasicColorFactory.getInstance(); if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).BUILD_ON_PATH, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.buildOnPathGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).SPOT_TAKEN, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.spotTakenGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).SELECT_BUILD_SPOT, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.selectBuildSpotGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).ROAD_COLLISION, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.roadCollisionGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).NO_MONEY, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.noMoneyGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).BUILDING_COLLISION, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.buildingCollisionGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).STRUCTURE_TO_CLOSE, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.structureToCloseCollisionGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).BUILDING, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.buildingGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).MAP_EDGE, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.mapEdgeGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        super.setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(allBinaryGameLayerManager);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
        this.buildOnPathGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.spotTakenGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.selectBuildSpotGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.roadCollisionGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.noMoneyGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.buildingCollisionGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.structureToCloseCollisionGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.buildingGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.mapEdgeGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
    }
    

    processGameSpecific(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, item: ABCustomItem | null, itemIndex: i32): void {
        if (JThrowable.pending !== null) return;
        super.process(layerManager); if (JThrowable.pending !== null) return;
        this.buildFromMotionInput(rtsPlayerLayerInterface, layerManager, item, itemIndex); if (JThrowable.pending !== null) return;
    }
    

    isPositionBlocked(): bool {
        if (JThrowable.pending !== null) return false;
        return this.dropCellPositionHistory!.isCellPositionWithDrop(this.getSelectedGeographicCellPosition());
    }
    

    isDemoLocked(item: ABCustomItem | null): bool {
        if (JThrowable.pending !== null) return false;
        let factoryItem: LayerInterfaceFactoryImageItem | null = changetype<LayerInterfaceFactoryImageItem | null>(item);
        let layerInterfaceFactoryInterface: DemoLockedWithCostLayerInterfaceFactoryInterface | null = changetype<DemoLockedWithCostLayerInterfaceFactoryInterface | null>(factoryItem!.getLayerInterfaceFactoryInterface()); if (JThrowable.pending !== null) return false;
        if (jnp<LockedUtil | null>(LockedUtil.getInstance()).isLocked() && layerInterfaceFactoryInterface!.isDemoLocked()) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    buildFromMotionInput(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, item: ABCustomItem | null, itemIndex: i32): void {
        if (JThrowable.pending !== null) return;
        let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(commonStrings!.START, this, "buildFromMotionInput"); if (JThrowable.pending !== null) return;
        if (layerManager == null) {
            { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
        } if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(layerManager);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
        if (this.isDemoLocked(item)) { if (JThrowable.pending !== null) return;
            rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return;
            jnp<LockedFeatureNotificationUtil | null>(LockedFeatureNotificationUtil.getInstance()).fireWithColor(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
            return;
        } if (JThrowable.pending !== null) return;
        let geographicMapCellPosition: GeographicMapCellPosition | null = this.getSelectedGeographicCellPosition(); if (JThrowable.pending !== null) return;
        if (geographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            if (!this.isPositionBlocked()) { if (JThrowable.pending !== null) return;
                let geographicMapCellType: GeographicMapCellType | null = geographicMapInterface!.getCellTypeAt(geographicMapCellPosition); if (JThrowable.pending !== null) return;
                let raceTrackGeographicMapCellTypeFactory: RaceTrackGeographicMapCellTypeFactory | null = changetype<RaceTrackGeographicMapCellTypeFactory | null>(geographicMapInterface!.getGeographicMapCellTypeFactory()); if (JThrowable.pending !== null) return;
                if (!raceTrackGeographicMapCellTypeFactory!.isPath(geographicMapCellType)) { if (JThrowable.pending !== null) return;
                    if (JArrays.get(this.newUnconstructedRTSLayerInterfaceArray, itemIndex) == CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return;
                        JArrays.put(this.newUnconstructedRTSLayerInterfaceArray, itemIndex, this.getInstance3(layerManager, item, geographicMapCellPosition)); if (JThrowable.pending !== null) return;
                    } else { if (JThrowable.pending !== null) return;
                        let positionedLayer: RTSLayer | null = changetype<RTSLayer | null>(JArrays.get(this.newUnconstructedRTSLayerInterfaceArray, itemIndex)); if (JThrowable.pending !== null) return;
                        let cellPoint: GPoint | null = geographicMapCellPosition!.getPoint(); if (JThrowable.pending !== null) return;
                        positionedLayer!.setPosition(cellPoint!.getX(), cellPoint!.getY(), cellPoint!.getZ()); if (JThrowable.pending !== null) return;
                        positionedLayer!.geographicMapCellPositionAreaBase!.update(geographicMapInterface); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                    let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(JArrays.get(this.newUnconstructedRTSLayerInterfaceArray, itemIndex)); if (JThrowable.pending !== null) return;
                    this.attemptBuild(rtsPlayerLayerInterface, layerManager, rtsLayer, itemIndex); if (JThrowable.pending !== null) return;
                } else { if (JThrowable.pending !== null) return;
                    rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return;
                    if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return;
                        jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.buildOnPathGameNotificationEvent); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return;
                if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return;
                    jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.spotTakenGameNotificationEvent); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else {
            rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return;
            if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return;
                jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.selectBuildSpotGameNotificationEvent); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    attemptBuild(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, layerInterface: RTSLayer | null, itemIndex: i32): bool {
        if (JThrowable.pending !== null) return false;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Layer: ")).append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(layerInterface))), this, "attemptBuild"); if (JThrowable.pending !== null) return false;
        let geographicMapCellPositionArea: GeographicMapCellPositionAreaBase | null = layerInterface!.geographicMapCellPositionAreaBase;
        let occupyList: BasicArrayList | null = geographicMapCellPositionArea!.getOccupyingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return false;
        if (!this.isBuildAttemptValid(rtsPlayerLayerInterface, layerInterface)) { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        let geographicMapCellType: GeographicMapCellType | null = null;
        for (let index: i32 = occupyList!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(layerManager);
            let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return false;
            { const jt = geographicMapInterface!.getCellTypeAt(changetype<GeographicMapCellPosition | null>(occupyList!.get(index))); if (JThrowable.pending !== null) return false; geographicMapCellType = jt; }; if (JThrowable.pending !== null) return false;
            let raceTrackGeographicMapCellTypeFactory: RaceTrackGeographicMapCellTypeFactory | null = changetype<RaceTrackGeographicMapCellTypeFactory | null>(geographicMapInterface!.getGeographicMapCellTypeFactory()); if (JThrowable.pending !== null) return false;
            if (raceTrackGeographicMapCellTypeFactory!.isPath(geographicMapCellType)) { if (JThrowable.pending !== null) return false;
                rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return false;
                if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return false;
                    jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.roadCollisionGameNotificationEvent); if (JThrowable.pending !== null) return false;
                } if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        let cost: i32 = layerInterface!.getCost(); if (JThrowable.pending !== null) return false;
        let capital: Capital | null = rtsPlayerLayerInterface!.getCapital(); if (JThrowable.pending !== null) return false;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return false;
        stringBuffer!.append("Trying to Build: "); if (JThrowable.pending !== null) return false;
        stringBuffer!.append(layerInterface!.getName()); if (JThrowable.pending !== null) return false;
        stringBuffer!.append(" for: $"); if (JThrowable.pending !== null) return false;
        stringBuffer!.appendint(cost); if (JThrowable.pending !== null) return false;
        stringBuffer!.append(" with "); if (JThrowable.pending !== null) return false;
        stringBuffer!.appendint(capital!.getTotalMoney()); if (JThrowable.pending !== null) return false;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "attemptBuild"); if (JThrowable.pending !== null) return false;
        if (cost <= capital!.getTotalMoney()) { if (JThrowable.pending !== null) return false;
            layerInterface!.construct(rtsPlayerLayerInterface); if (JThrowable.pending !== null) return false;
            JArrays.put(this.newUnconstructedRTSLayerInterfaceArray, itemIndex, CollidableDestroyableDamageableLayer.getNullInstance()); if (JThrowable.pending !== null) return false;
            capital!.removeMoney(cost); if (JThrowable.pending !== null) return false;
            this.add(rtsPlayerLayerInterface, layerManager, layerInterface); if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return false;
            if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return false;
                jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.noMoneyGameNotificationEvent); if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isBuildAttemptValid(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerInterface: RTSLayer | null): bool {
        if (JThrowable.pending !== null) return false;
        let geographicMapCellPositionArea: GeographicMapCellPositionAreaBase | null = layerInterface!.geographicMapCellPositionAreaBase;
        let occupyList: BasicArrayList | null = geographicMapCellPositionArea!.getOccupyingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return false;
        if (this.dropCellPositionHistory!.anyCellPositionWithDrop(occupyList)) { if (JThrowable.pending !== null) return false;
            rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return false;
            if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return false;
                jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.buildingCollisionGameNotificationEvent); if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        if (this.isUnitProducer && this.dropCellPositionHistory!.anyCellPositionWithDrop(geographicMapCellPositionArea!.getSurroundingGeographicMapCellPositionList())) { if (JThrowable.pending !== null) return false;
            rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return false;
            if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return false;
                jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.structureToCloseCollisionGameNotificationEvent); if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
            return false;
        } else { if (JThrowable.pending !== null) return false;
            if (this.isSurroundingCellsOffMap(layerInterface)) { if (JThrowable.pending !== null) return false;
                rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return false;
                if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return false;
                    jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.mapEdgeGameNotificationEvent); if (JThrowable.pending !== null) return false;
                } if (JThrowable.pending !== null) return false;
                return false;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return true;
    }
    

    add(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, layerInterface: RTSLayer | null): void {
        if (JThrowable.pending !== null) return;
        let geographicMapCellPositionArea: GeographicMapCellPositionAreaBase | null = layerInterface!.geographicMapCellPositionAreaBase;
        let occupyList: BasicArrayList | null = geographicMapCellPositionArea!.getOccupyingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return;
        this.dropCellPositionHistory!.addAll(occupyList, layerInterface); if (JThrowable.pending !== null) return;
        let rtsPlayerGameInput: RTSPlayerGameInput | null = changetype<RTSPlayerGameInput | null>(rtsPlayerLayerInterface!.getPlayerGameInput()); if (JThrowable.pending !== null) return;
        rtsPlayerGameInput!.setSelectedRTSLayer(layerInterface, this.getSelectedGeographicCellPosition()); if (JThrowable.pending !== null) return;
        layerManager!.append(layerInterface); if (JThrowable.pending !== null) return;
        rtsPlayerLayerInterface!.add(BuildingSound.getInstance()); if (JThrowable.pending !== null) return;
        if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return;
            jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.buildingGameNotificationEvent); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    isSurroundingCellsOffMap(layerInterface: RTSLayer | null): bool {
        if (JThrowable.pending !== null) return false;
        let geographicMapCellPositionArea: GeographicMapCellPositionAreaBase | null = layerInterface!.geographicMapCellPositionAreaBase;
        let occupyList: BasicArrayList | null = geographicMapCellPositionArea!.getOccupyingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return false;
        let surroundList: BasicArrayList | null = geographicMapCellPositionArea!.getSurroundingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return false;
        let occupySize: i32 = occupyList!.size(); if (JThrowable.pending !== null) return false;
        let surroundSize: i32 = surroundList!.size(); if (JThrowable.pending !== null) return false;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return false;
        stringBuffer!.append("occupySize: "); if (JThrowable.pending !== null) return false;
        stringBuffer!.appendint(occupySize); if (JThrowable.pending !== null) return false;
        stringBuffer!.append(" surroundSize: "); if (JThrowable.pending !== null) return false;
        stringBuffer!.appendint(surroundSize); if (JThrowable.pending !== null) return false;
        stringBuffer!.append(" surroundList: "); if (JThrowable.pending !== null) return false;
        stringBuffer!.append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(surroundList)); if (JThrowable.pending !== null) return false;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "isSurroundingCellsOffMap"); if (JThrowable.pending !== null) return false;
        let isSurroundOffMap: bool = false;
        if (occupySize == 1 && surroundSize != 8) {
            isSurroundOffMap = true;
        } else if (occupySize == 4 && surroundSize != 12) {
            isSurroundOffMap = true;
        }
        if (occupySize == 0 || isSurroundOffMap) {
            return true;
        } else {
            return false;
        }
        return false;
    }
}

