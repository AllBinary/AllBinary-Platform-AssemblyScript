/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2002 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot  
 */
// Generated Code Do Not Modify
// package org.allbinary.game.input.form
// import org.allbinary.game.layer.AdvancedPlayerOwnedRTSLayers
// import org.allbinary.game.layer.AdvancedRTSPlayerLayerInterface
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.RTSLayerEvent
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.game.layer.building.event.BuildingEventHandler
// import org.allbinary.game.layer.building.event.LocalPlayerBuildingEventHandler
// import org.allbinary.game.layer.waypoint.WaypointCellPositionHistory
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.game.identification.Group
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.NullPathFindingLayer
// import org.allbinary.game.layer.hud.event.GameNotificationEvent
// import org.allbinary.game.layer.hud.event.GameNotificationEventHandler
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.media.audio.ErrorSound
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface
// import org.allbinary.media.graphics.geography.map.drop.DropCellPositionHistory

@global export class BuildingAdvancedRTSFormInput extends BuildingRTSFormInput {

    jclassName(): string {
        return "org.allbinary.game.input.form.BuildingAdvancedRTSFormInput";
    }
    atLeastOneHouseGameNotificationEvent: GameNotificationEvent | null = null;
    BUILD_BUILDING_RTS_LAYER_EVENT: RTSLayerEvent | null = null;

    jfields_BuildingAdvancedRTSFormInput(): void {
    
    this.BUILD_BUILDING_RTS_LAYER_EVENT = new RTSLayerEvent().jinit_RTSLayerEvent_1(NullPathFindingLayer.NULL_PATH_FINDING_LAYER);
    }
    

    jinit_BuildingAdvancedRTSFormInput_2(groupInterface: StaticArray<Group | null> | null, isUnitProducer: bool): BuildingAdvancedRTSFormInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_BuildingRTSFormInput_2(groupInterface, isUnitProducer);
        this.jfields_BuildingAdvancedRTSFormInput();
        let basicColorFactory: BasicColorFactory | null = BasicColorFactory.getInstance(); if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, "Build At Least One House First", jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(2), basicColorFactory!.WHITE, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.atLeastOneHouseGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        super.setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(allBinaryGameLayerManager);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
        this.atLeastOneHouseGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
    }
    

    isPositionBlocked(): bool {
        if (JThrowable.pending !== null) return false;
        if (jnp<DropCellPositionHistory | null>(DropCellPositionHistory.getInstance()).isCellPositionWithDrop(this.getSelectedGeographicCellPosition()) || jnp<WaypointCellPositionHistory | null>(WaypointCellPositionHistory.getInstance()).isCellPositionWithDrop(this.getSelectedGeographicCellPosition())) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isBuildAttemptValid(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerInterface: RTSLayer | null): bool {
        if (JThrowable.pending !== null) return false;
        let advancedRTSPlayerLayerInterface: AdvancedRTSPlayerLayerInterface | null = changetype<AdvancedRTSPlayerLayerInterface | null>(rtsPlayerLayerInterface);
        let advancedPlayerOwnedRTSLayers: AdvancedPlayerOwnedRTSLayers | null = advancedRTSPlayerLayerInterface!.getAdvancedPlayerOwnedRTSLayers(); if (JThrowable.pending !== null) return false;
        let totalHouses: i32 = jnp<BasicArrayList | null>(advancedPlayerOwnedRTSLayers!.getHouseList()).size(); if (JThrowable.pending !== null) return false;
        if (totalHouses < 1 && JString.indexOf1(jsnp(layerInterface!.getName()), " House") < 0) { if (JThrowable.pending !== null) return false;
            rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return false;
            if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return false;
                jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.atLeastOneHouseGameNotificationEvent); if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return super.isBuildAttemptValid(rtsPlayerLayerInterface, layerInterface);
    }
    

    add(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, layerInterface: RTSLayer | null): void {
        if (JThrowable.pending !== null) return;
        this.BUILD_BUILDING_RTS_LAYER_EVENT!.setRtsLayer(changetype<PathFindingLayerInterface | null>(layerInterface)); if (JThrowable.pending !== null) return;
        jnp<BuildingEventHandler | null>(BuildingEventHandler.getInstance()).fireEvent(this.BUILD_BUILDING_RTS_LAYER_EVENT); if (JThrowable.pending !== null) return;
        if ((changetype<AdvancedRTSPlayerLayerInterface | null>(rtsPlayerLayerInterface))!.isLocalPlayer()) { if (JThrowable.pending !== null) return;
            jnp<LocalPlayerBuildingEventHandler | null>(LocalPlayerBuildingEventHandler.getInstance()).fireEvent(this.BUILD_BUILDING_RTS_LAYER_EVENT); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        super.add(rtsPlayerLayerInterface, layerManager, layerInterface); if (JThrowable.pending !== null) return;
    }
}

