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
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.game.layer.AdvancedPlayerOwnedRTSLayers
// import org.allbinary.game.layer.AdvancedRTSGameLayer
// import org.allbinary.game.layer.AdvancedRTSPlayerLayerInterface
// import org.allbinary.game.layer.RTSGameStrings
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.game.layer.capital.Capital
// import org.allbinary.game.layer.unit.UnitLayer
// import org.allbinary.game.layer.waypoint.WorkWaypoint
// import org.allbinary.media.audio.BuildingSound
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.game.identification.Group
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.GeographicMapCellPositionAreaBase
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
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface

@global export class UnitRTSFormInput extends RTSFormInput {

    jclassName(): string {
        return "org.allbinary.game.input.form.UnitRTSFormInput";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (UnitRTSFormInput.jclinitDone) return;
        const jsaved = JThrowable.take(); UnitRTSFormInput.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        UnitRTSFormInput.jclinitDone = true;
        UnitRTSFormInput.jclinit_DECAL_ID(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_DECAL_ID: JInteger | null = null;
    static get DECAL_ID(): JInteger | null {
        UnitRTSFormInput.jclinit();
        return UnitRTSFormInput.jv_DECAL_ID;
    }
    static set DECAL_ID(value: JInteger | null) {
        UnitRTSFormInput.jclinit();
        UnitRTSFormInput.jv_DECAL_ID = value;
    }
    static jclinit_DECAL_ID(): void {
        UnitRTSFormInput.jv_DECAL_ID = jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(23);
    }
    noMoneyGameNotificationEvent: GameNotificationEvent | null = null;
    newUnitGameNotificationEvent: GameNotificationEvent | null = null;

    jfields_UnitRTSFormInput(): void {
    
    
    }
    

    jinit_UnitRTSFormInput_1(groupInterface: StaticArray<Group | null> | null): UnitRTSFormInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_RTSFormInput_1(groupInterface);
        this.jfields_UnitRTSFormInput();
        let smallIntegerSingletonFactory: SmallIntegerSingletonFactory | null = SmallIntegerSingletonFactory.getInstance(); if (JThrowable.pending !== null) return this;
        let basicColorFactory: BasicColorFactory | null = BasicColorFactory.getInstance(); if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).NO_MONEY, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.WHITE, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.noMoneyGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).NEW_UNIT, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.WHITE, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.newUnitGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        jnp(this.getHashtable()).put(WorkWaypoint.ID, smallIntegerSingletonFactory!.getAt(50)); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        super.setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(allBinaryGameLayerManager);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
        this.noMoneyGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.newUnitGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
    }
    

    processGameSpecific(associatedRtsLayer: CollidableDestroyableDamageableLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, item: ABCustomItem | null, itemIndex: i32): void {
        if (JThrowable.pending !== null) return;
        super.process(layerManager); if (JThrowable.pending !== null) return;
        let associatedRtsLayer2: RTSLayer | null = changetype<RTSLayer | null>(associatedRtsLayer);
        let geographicMapCellPositionArea: GeographicMapCellPositionAreaBase | null = associatedRtsLayer2!.geographicMapCellPositionAreaBase;
        let geographicMapCellPosition: GeographicMapCellPosition | null = geographicMapCellPositionArea!.getNextSurroundingGeographicMapCellPosition(); if (JThrowable.pending !== null) return;
        jnp(this.getHashtable()).put(Layer.ID, associatedRtsLayer); if (JThrowable.pending !== null) return;
        jnp(this.getHashtable()).put(UnitRTSFormInput.DECAL_ID, (changetype<AdvancedRTSPlayerLayerInterface | null>(rtsPlayerLayerInterface))!.getDecalBasicColor()); if (JThrowable.pending !== null) return;
        if (JArrays.get(this.newUnconstructedRTSLayerInterfaceArray, itemIndex) == CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return;
            JArrays.put(this.newUnconstructedRTSLayerInterfaceArray, itemIndex, this.getInstance3(layerManager, item, geographicMapCellPosition)); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            let selectedCellPoint: GPoint | null = geographicMapCellPosition!.getPoint(); if (JThrowable.pending !== null) return;
            let positionedLayer: RTSLayer | null = changetype<RTSLayer | null>(JArrays.get(this.newUnconstructedRTSLayerInterfaceArray, itemIndex)); if (JThrowable.pending !== null) return;
            positionedLayer!.setPosition(selectedCellPoint!.getX(), selectedCellPoint!.getY(), positionedLayer!.getZP()); if (JThrowable.pending !== null) return;
            let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(positionedLayer!.allBinaryGameLayerManagerP);
            let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
            positionedLayer!.geographicMapCellPositionAreaBase!.update(geographicMapInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        let cellPoint: GPoint | null = geographicMapCellPosition!.getMidPoint(); if (JThrowable.pending !== null) return;
        let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(JArrays.get(this.newUnconstructedRTSLayerInterfaceArray, itemIndex)); if (JThrowable.pending !== null) return;
        rtsLayer!.setPosition(cellPoint!.getX() - rtsLayer!.getHalfWidth(), cellPoint!.getY() - rtsLayer!.getHalfHeight(), rtsLayer!.getZP()); if (JThrowable.pending !== null) return;
        this.attemptBuild(associatedRtsLayer2, rtsPlayerLayerInterface, layerManager, changetype<RTSLayer | null>(rtsLayer), itemIndex); if (JThrowable.pending !== null) return;
    }
    

    attemptBuild(associatedRtsLayer: RTSLayer | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerManager: AllBinaryLayerManager | null, layerInterface: RTSLayer | null, itemIndex: i32): void {
        if (JThrowable.pending !== null) return;
        let cost: i32 = layerInterface!.getCost(); if (JThrowable.pending !== null) return;
        let capital: Capital | null = rtsPlayerLayerInterface!.getCapital(); if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append("Trying to Build: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(layerInterface!.getName()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" for: $"); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(cost); if (JThrowable.pending !== null) return;
        stringBuffer!.append(" with "); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(capital!.getTotalMoney()); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "attemptBuild"); if (JThrowable.pending !== null) return;
        if (cost <= capital!.getTotalMoney()) { if (JThrowable.pending !== null) return;
            layerInterface!.construct(rtsPlayerLayerInterface); if (JThrowable.pending !== null) return;
            JArrays.put(this.newUnconstructedRTSLayerInterfaceArray, itemIndex, CollidableDestroyableDamageableLayer.getNullInstance()); if (JThrowable.pending !== null) return;
            rtsPlayerLayerInterface!.add(BuildingSound.getInstance()); if (JThrowable.pending !== null) return;
            capital!.removeMoney(cost); if (JThrowable.pending !== null) return;
            jnp<AssignWaypointsUtil | null>(AssignWaypointsUtil.getInstance()).set(changetype<UnitLayer | null>(layerInterface), changetype<AdvancedRTSGameLayer | null>(associatedRtsLayer)); if (JThrowable.pending !== null) return;
            layerManager!.appendAt(layerInterface, PlayersSingletonFactory.total); if (JThrowable.pending !== null) return;
            let advancedRTSPlayerLayerInterface: AdvancedRTSPlayerLayerInterface | null = changetype<AdvancedRTSPlayerLayerInterface | null>(rtsPlayerLayerInterface);
            let advancedPlayerOwnedRTSLayers: AdvancedPlayerOwnedRTSLayers | null = advancedRTSPlayerLayerInterface!.getAdvancedPlayerOwnedRTSLayers(); if (JThrowable.pending !== null) return;
            advancedPlayerOwnedRTSLayers!.addUnit(layerInterface); if (JThrowable.pending !== null) return;
            if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return;
                jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.newUnitGameNotificationEvent); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return;
            if (!rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return;
                jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.noMoneyGameNotificationEvent); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

