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
// package org.allbinary.game.input.form
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.game.input.RTSPlayerGameInput
// import org.allbinary.game.layer.AdvancedRTSGameLayer
// import org.allbinary.game.layer.AdvancedRTSPlayerLayerInterface
// import org.allbinary.game.layer.RTSGameStrings
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.RTSLayerEvent
// import org.allbinary.game.layer.RTSLayerUtil
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.game.layer.capital.Capital
// import org.allbinary.game.layer.waypoint.WaypointCellPositionHistory
// import org.allbinary.game.layer.waypoint.WaypointLayer
// import org.allbinary.game.layer.waypoint.event.WaypointEventHandlerFactory
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.util.BasicArrayList
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.game.identification.Group
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.game.layer.GeographicMapCellPositionAreaBase
// import org.allbinary.game.layer.NullPathFindingLayer
// import org.allbinary.game.layer.NullRTSLayer
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.game.layer.hud.event.GameNotificationEvent
// import org.allbinary.game.layer.hud.event.GameNotificationEventHandler
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.layer.Layer
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.media.audio.ErrorSound
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface
// import org.allbinary.media.graphics.geography.map.drop.DropCellPositionHistory
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellTypeFactory

@global export class WaypointRTSFormInput extends RTSFormInput {

    jclassName(): string {
        return "org.allbinary.game.input.form.WaypointRTSFormInput";
    }
    WAYPOINT_EVENT: RTSLayerEvent | null = null;
    dragToSpotGameNotificationEvent: GameNotificationEvent | null = null;
    spotTakenGameNotificationEvent: GameNotificationEvent | null = null;
    buildingCollisionGameNotificationEvent: GameNotificationEvent | null = null;
    roadCollisionGameNotificationEvent: GameNotificationEvent | null = null;
    newWaypointGameNotificationEvent: GameNotificationEvent | null = null;
    noMoneyGameNotificationEvent: GameNotificationEvent | null = null;
    isPrimaryWaypointCreator: bool = false;
    stickyAssociatedRtsLayer: PathFindingLayerInterface | null = null;

    jfields_WaypointRTSFormInput(): void {
    this.WAYPOINT_EVENT = new RTSLayerEvent().jinit_RTSLayerEvent_1(NullRTSLayer.NULL_RTS_LAYER);
    
    
    
    
    
    
    
    this.stickyAssociatedRtsLayer = NullPathFindingLayer.NULL_PATH_FINDING_LAYER;
    }
    

    jinit_WaypointRTSFormInput_2(groupInterface: StaticArray<Group | null> | null, isPrimaryWaypointCreator: bool): WaypointRTSFormInput {
        super.jinit_RTSFormInput_1(groupInterface);
        this.jfields_WaypointRTSFormInput();
        this.isPrimaryWaypointCreator = isPrimaryWaypointCreator;
        let smallIntegerSingletonFactory: SmallIntegerSingletonFactory | null = SmallIntegerSingletonFactory.getInstance(); if (JThrowable.pending !== null) return this;
        let basicColorFactory: BasicColorFactory | null = BasicColorFactory.getInstance(); if (JThrowable.pending !== null) return this;
        this.dragToSpotGameNotificationEvent = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, RTSGameStrings.getInstance()!.DRAG_TO_SPOT, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.WHITE, BooleanFactory.getInstance()!.FALSE); if (JThrowable.pending !== null) return this;
        this.spotTakenGameNotificationEvent = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, RTSGameStrings.getInstance()!.SPOT_TAKEN, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.WHITE, BooleanFactory.getInstance()!.FALSE); if (JThrowable.pending !== null) return this;
        this.buildingCollisionGameNotificationEvent = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, RTSGameStrings.getInstance()!.BUILDING_COLLISION, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.WHITE, BooleanFactory.getInstance()!.FALSE); if (JThrowable.pending !== null) return this;
        this.roadCollisionGameNotificationEvent = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, RTSGameStrings.getInstance()!.ROAD_COLLISION, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.WHITE, BooleanFactory.getInstance()!.FALSE); if (JThrowable.pending !== null) return this;
        this.newWaypointGameNotificationEvent = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, RTSGameStrings.getInstance()!.NEW_WAYPOINT, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.WHITE, BooleanFactory.getInstance()!.FALSE); if (JThrowable.pending !== null) return this;
        this.noMoneyGameNotificationEvent = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, RTSGameStrings.getInstance()!.NO_MONEY, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.WHITE, BooleanFactory.getInstance()!.FALSE); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        super.setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(allBinaryGameLayerManager);
        let geographicMapInterface: BasicGeographicMap | null = geographicMapCompositeInterface!.getGeographicMapInterface()![0]; if (JThrowable.pending !== null) return;
        this.dragToSpotGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.spotTakenGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.buildingCollisionGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.roadCollisionGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.newWaypointGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.noMoneyGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
    }
    

    processAtPoint(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, point: GPoint | null): void {
        super.process(layerManager); if (JThrowable.pending !== null) return;
        if (this.isStickyItemSelected() || associatedRtsLayer == CollidableDestroyableDamageableLayer.getNullInstance()) {
            if (this.isStickyItemSelected() && associatedRtsLayer == CollidableDestroyableDamageableLayer.getNullInstance()) {
                let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(layerManager);
                let geographicMapInterface: BasicGeographicMap | null = geographicMapCompositeInterface!.getGeographicMapInterface()![0]; if (JThrowable.pending !== null) return;
                let allBinaryTiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
                let x: i32 = point!.getX() + allBinaryTiledLayer!.getXP(); if (JThrowable.pending !== null) return;
                let y: i32 = point!.getY() + allBinaryTiledLayer!.getYP(); if (JThrowable.pending !== null) return;
                let geographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXY(x, y); if (JThrowable.pending !== null) return;
                this.processCellPosition(rtsPlayerLayerInterface, layerManager, geographicMapCellPosition); if (JThrowable.pending !== null) return;
            } else {
                if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) {
                    GameNotificationEventHandler.getInstance()!.fireEvent(this.dragToSpotGameNotificationEvent); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else {
            if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) {
                GameNotificationEventHandler.getInstance()!.fireEvent(this.spotTakenGameNotificationEvent); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processCellPosition(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, geographicMapCellPosition: GeographicMapCellPosition | null): void {
        let itemIndex: i32 = this.getSelectedStickyItemIndex(); if (JThrowable.pending !== null) return;
        if (this.newUnconstructedRTSLayerInterfaceArray![itemIndex] == CollidableDestroyableDamageableLayer.getNullInstance()) {
            this.newUnconstructedRTSLayerInterfaceArray![itemIndex] = this.getInstance3(layerManager, this.getSelectedStickyItem(), geographicMapCellPosition); if (JThrowable.pending !== null) return;
        } else {
            let cellPoint: GPoint | null = geographicMapCellPosition!.getPoint(); if (JThrowable.pending !== null) return;
            let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(this.newUnconstructedRTSLayerInterfaceArray![itemIndex]);
            rtsLayer!.setPosition(cellPoint!.getX(), cellPoint!.getY(), rtsLayer!.getZP()); if (JThrowable.pending !== null) return;
            let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(rtsLayer!.allBinaryGameLayerManagerP);
            let geographicMapInterface: BasicGeographicMap | null = geographicMapCompositeInterface!.getGeographicMapInterface()![0]; if (JThrowable.pending !== null) return;
            rtsLayer!.geographicMapCellPositionAreaBase!.update(geographicMapInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.attemptBuild(rtsPlayerLayerInterface, layerManager, changetype<RTSLayer | null>(this.newUnconstructedRTSLayerInterfaceArray![itemIndex]), itemIndex); if (JThrowable.pending !== null) return;
    }
    

    processStickyGameSpecific(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, item: ABCustomItem | null, index: i32): void {
        this.logUtil!.putF(jstr("Set Sticking Item: ") + jstr(item), this, "processSticky"); if (JThrowable.pending !== null) return;
        this.setSelectedStickyItem(item); if (JThrowable.pending !== null) return;
        this.setSelectedStickyItemIndex(index); if (JThrowable.pending !== null) return;
        this.setStickyItemSelected(true); if (JThrowable.pending !== null) return;
        this.stickyAssociatedRtsLayer = changetype<RTSLayer | null>(associatedRtsLayer);
        this.getHashtable()!.put(Layer.ID, associatedRtsLayer); if (JThrowable.pending !== null) return;
    }
    

    attemptBuild(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, layerInterface: RTSLayer | null, itemIndex: i32): bool {
        this.logUtil!.putF(jstr("Layer: ") + jstr(layerInterface), this, "attemptBuild"); if (JThrowable.pending !== null) return false;
        if (layerInterface == null) {
            this.logUtil!.put("Layer was null", this, "attemptBuild", new JException().jinit_JException_0()); if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        let geographicMapCellPositionArea: GeographicMapCellPositionAreaBase | null = layerInterface!.geographicMapCellPositionAreaBase;
        let list: BasicArrayList | null = geographicMapCellPositionArea!.getOccupyingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return false;
        if (DropCellPositionHistory.getInstance()!.anyCellPositionWithDrop(list) || WaypointCellPositionHistory.getInstance()!.anyCellPositionWithDrop(list)) {
            rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return false;
            if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) {
                GameNotificationEventHandler.getInstance()!.fireEvent(this.buildingCollisionGameNotificationEvent); if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(layerManager);
        let geographicMapInterface: BasicGeographicMap | null = geographicMapCompositeInterface!.getGeographicMapInterface()![0]; if (JThrowable.pending !== null) return false;
        let raceTrackGeographicMapCellTypeFactory: RaceTrackGeographicMapCellTypeFactory | null = changetype<RaceTrackGeographicMapCellTypeFactory | null>(geographicMapInterface!.getGeographicMapCellTypeFactory()); if (JThrowable.pending !== null) return false;
        let geographicMapCellType: GeographicMapCellType | null = null;
        for (let index: i32 = list!.size(); --index >= 0; ) {
            geographicMapCellType = geographicMapInterface!.getCellTypeAt(changetype<GeographicMapCellPosition | null>(list!.get(index))); if (JThrowable.pending !== null) return false;
            if (raceTrackGeographicMapCellTypeFactory!.isPath(geographicMapCellType)) {
                rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return false;
                if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) {
                    GameNotificationEventHandler.getInstance()!.fireEvent(this.roadCollisionGameNotificationEvent); if (JThrowable.pending !== null) return false;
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
        if (cost <= capital!.getTotalMoney()) {
            layerInterface!.construct(rtsPlayerLayerInterface); if (JThrowable.pending !== null) return false;
            this.newUnconstructedRTSLayerInterfaceArray![itemIndex] = CollidableDestroyableDamageableLayer.getNullInstance(); if (JThrowable.pending !== null) return false;
            capital!.removeMoney(cost); if (JThrowable.pending !== null) return false;
            WaypointCellPositionHistory.getInstance()!.addList(list, layerInterface); if (JThrowable.pending !== null) return false;
            let geographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXY(layerInterface!.getXP(), layerInterface!.getYP()); if (JThrowable.pending !== null) return false;
            let waypointLayer: WaypointLayer | null = changetype<WaypointLayer | null>(layerInterface);
            this.addWayPoint(waypointLayer); if (JThrowable.pending !== null) return false;
            let rtsPlayerGameInput: RTSPlayerGameInput | null = changetype<RTSPlayerGameInput | null>(rtsPlayerLayerInterface!.getPlayerGameInput()); if (JThrowable.pending !== null) return false;
            rtsPlayerGameInput!.setSelectedRTSLayer(layerInterface, geographicMapCellPosition); if (JThrowable.pending !== null) return false;
            let advancedRTSPlayerLayerInterface: AdvancedRTSPlayerLayerInterface | null = changetype<AdvancedRTSPlayerLayerInterface | null>(rtsPlayerLayerInterface);
            advancedRTSPlayerLayerInterface!.getAdvancedPlayerOwnedRTSLayers()!.addWaypoint(layerInterface); if (JThrowable.pending !== null) return false;
            layerManager!.append(layerInterface); if (JThrowable.pending !== null) return false;
            let waypointAvancedRTSGameLayer: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(waypointLayer);
            rtsPlayerLayerInterface!.add(waypointAvancedRTSGameLayer!.getWaypointBehavior()!.getWaypoint()!.getSound()); if (JThrowable.pending !== null) return false;
            if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) {
                GameNotificationEventHandler.getInstance()!.fireEvent(this.newWaypointGameNotificationEvent); if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
            return true;
        } else {
            rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return false;
            if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) {
                GameNotificationEventHandler.getInstance()!.fireEvent(this.noMoneyGameNotificationEvent); if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    addWayPoint(layerInterface: WaypointLayer | null): void {
        let stickyAssociatedAdvandedRtsLayer: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(this.stickyAssociatedRtsLayer);
        let list: BasicArrayList | null = stickyAssociatedAdvandedRtsLayer!.getWaypointBehavior()!.getOwnedWaypointList(); if (JThrowable.pending !== null) return;
        RTSLayerUtil.getInstance()!.destroyAndClear(list); if (JThrowable.pending !== null) return;
        list!.add(layerInterface); if (JThrowable.pending !== null) return;
        if (this.isPrimaryWaypointCreator) {
            PrimaryWaypointHelper.getInstance()!.setWaypointLayer(layerInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.WAYPOINT_EVENT!.setRtsLayer(layerInterface); if (JThrowable.pending !== null) return;
        WaypointEventHandlerFactory.getInstance1(layerInterface!.getGroupInterface()![0])!.fireEvent(this.WAYPOINT_EVENT); if (JThrowable.pending !== null) return;
    }
}

