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
// package org.allbinary.game.input
// import javax.microedition.lcdui.Canvas
// import org.allbinary.game.layer.RTSGameStrings
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.RTSLayerInfoPaintable
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.game.layer.capital.Capital
// import org.allbinary.media.audio.DowngradeSound
// import org.allbinary.media.audio.UpgradeSound
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.util.BasicArrayListUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.InputFeatureFactory
// import org.allbinary.game.input.event.GameKeyEvent
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.hud.event.GameNotificationEvent
// import org.allbinary.game.layer.hud.event.GameNotificationEventHandler
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.util.visitor.Visitor
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.media.audio.ErrorSound
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface

@global export class SelectedRTSLayersPlayerGameInput extends PlayerGameInput {

    jclassName(): string {
        return "org.allbinary.game.input.SelectedRTSLayersPlayerGameInput";
    }
    inputProcessorArray: StaticArray<GameInputProcessor | null> | null = null;
    list: BasicArrayList | null = null;
    isSingleKeyProcessing: bool = false;
    selectedRTSLayersList: BasicArrayList | null = null;
    preSelectedRTSLayersList: BasicArrayList | null = null;
    paintSelectedRTSLayersList: BasicArrayList | null = null;
    rtsPlayerLayerInterface: RTSPlayerLayerInterface | null = null;
    selectRTSLayerVisitorInterface: Visitor | null = null;
    upgradeGameNotificationEvent: GameNotificationEvent | null = null;
    noMoneyGameNotificationEvent: GameNotificationEvent | null = null;
    downgradeGameNotificationEvent: GameNotificationEvent | null = null;

    jfields_SelectedRTSLayersPlayerGameInput(): void {
    this.inputProcessorArray = new StaticArray<GameInputProcessor | null>(jnp<InputFactory | null>(InputFactory.getInstance()).MAX);
    
    this.isSingleKeyProcessing = jnp<Features | null>(Features.getInstance()).isFeature(jnp<InputFeatureFactory | null>(InputFeatureFactory.getInstance()).SINGLE_KEY_REPEAT_PRESS) || jnp<Features | null>(Features.getInstance()).isFeature(jnp<InputFeatureFactory | null>(InputFeatureFactory.getInstance()).SINGLE_KEY_PRESS);
    this.selectedRTSLayersList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.preSelectedRTSLayersList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.paintSelectedRTSLayersList = jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance();
    
    
    
    
    
    }
    

    jinit_SelectedRTSLayersPlayerGameInput_5(towerInfoPaintable: RTSLayerInfoPaintable | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, list: BasicArrayList | null, playerInputId: i32, selectRTSLayerVisitorFactoryInterface: SelectRTSLayerVisitorFactoryInterface | null): SelectedRTSLayersPlayerGameInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_PlayerGameInput_3(list, new BasicArrayListD().jinit_BasicArrayListD_0(), playerInputId);
        this.jfields_SelectedRTSLayersPlayerGameInput(); if (JThrowable.pending !== null) return this;
        this.initInputProcessors(); if (JThrowable.pending !== null) return this;
        this.rtsPlayerLayerInterface = rtsPlayerLayerInterface;
        this.list = list;
        { const jt = selectRTSLayerVisitorFactoryInterface!.create(this); if (JThrowable.pending !== null) return this; this.selectRTSLayerVisitorInterface = jt; }; if (JThrowable.pending !== null) return this;
        let smallIntegerSingletonFactory: SmallIntegerSingletonFactory | null = SmallIntegerSingletonFactory.getInstance(); if (JThrowable.pending !== null) return this;
        let basicColorFactory: BasicColorFactory | null = BasicColorFactory.getInstance(); if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).UPGRADE, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.upgradeGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).NO_MONEY, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.noMoneyGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).DOWNGRADE, smallIntegerSingletonFactory!.getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.downgradeGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(allBinaryGameLayerManager);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
        this.upgradeGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.noMoneyGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
        this.downgradeGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
    }
    

    isSelected(rtsLayer: RTSLayer | null): bool {
        if (JThrowable.pending !== null) return false;
        if (this.selectedRTSLayersList!.contains(rtsLayer)) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    upgrade(): void {
        if (JThrowable.pending !== null) return;
        let anyChanged: bool = false;
        for (let index: i32 = this.selectedRTSLayersList!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(this.selectedRTSLayersList!.get(index)); if (JThrowable.pending !== null) return;
            if (rtsLayer!.isUpgradeable()) { if (JThrowable.pending !== null) return;
                let capital: Capital | null = this.rtsPlayerLayerInterface!.getCapital(); if (JThrowable.pending !== null) return;
                let upgradeCost: i32 = rtsLayer!.getUpgradeCost(); if (JThrowable.pending !== null) return;
                if (upgradeCost <= capital!.getTotalMoney()) { if (JThrowable.pending !== null) return;
                    anyChanged = true;
                    this.rtsPlayerLayerInterface!.add(UpgradeSound.getInstance()); if (JThrowable.pending !== null) return;
                    rtsLayer!.upgrade(); if (JThrowable.pending !== null) return;
                    capital!.removeMoney(upgradeCost); if (JThrowable.pending !== null) return;
                    if (!this.rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return;
                        jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.upgradeGameNotificationEvent); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } else { if (JThrowable.pending !== null) return;
                    this.rtsPlayerLayerInterface!.add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return;
                    if (!this.rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return;
                        jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.noMoneyGameNotificationEvent); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (anyChanged) {
            let rtsPlayerGameInput: RTSPlayerGameInput | null = (changetype<RTSPlayerGameInput | null>(this.rtsPlayerLayerInterface!.getPlayerGameInput())); if (JThrowable.pending !== null) return;
            rtsPlayerGameInput!.updatePaintable(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    downgrade(): void {
        if (JThrowable.pending !== null) return;
        let anyChanged: bool = false;
        for (let index: i32 = this.selectedRTSLayersList!.size(); (--index >= 0) && JThrowable.pending === null; ) {
            let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(this.selectedRTSLayersList!.get(index)); if (JThrowable.pending !== null) return;
            if (rtsLayer!.isDowngradeable()) { if (JThrowable.pending !== null) return;
                anyChanged = true;
                this.rtsPlayerLayerInterface!.add(DowngradeSound.getInstance()); if (JThrowable.pending !== null) return;
                let downgradeCost: i32 = rtsLayer!.getDowngradeCost(); if (JThrowable.pending !== null) return;
                rtsLayer!.downgrade(); if (JThrowable.pending !== null) return;
                let capital: Capital | null = this.rtsPlayerLayerInterface!.getCapital(); if (JThrowable.pending !== null) return;
                capital!.addMoney(downgradeCost); if (JThrowable.pending !== null) return;
                if (!this.rtsPlayerLayerInterface!.implmentsArtificialIntelligenceCompositeInterface()) { if (JThrowable.pending !== null) return;
                    jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.downgradeGameNotificationEvent); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (anyChanged) {
            let rtsPlayerGameInput: RTSPlayerGameInput | null = (changetype<RTSPlayerGameInput | null>(this.rtsPlayerLayerInterface!.getPlayerGameInput())); if (JThrowable.pending !== null) return;
            rtsPlayerGameInput!.updatePaintable(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    initInputProcessors(): void {
        if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.KEY_NUM1, new SelectedRTSLayersPlayerUpgradeGameInputProcessor().jinit_SelectedRTSLayersPlayerUpgradeGameInputProcessor_1(this)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.KEY_NUM3, new SelectedRTSLayersPlayerDowngradeGameInputProcessor().jinit_SelectedRTSLayersPlayerDowngradeGameInputProcessor_1(this)); if (JThrowable.pending !== null) return;
        GameInputProcessorUtil.init(this.inputProcessorArray); if (JThrowable.pending !== null) return;
    }
    

    processInputKey(key: i32): void {
        if (JThrowable.pending !== null) return;
        if (this.selectedRTSLayersList != null) {
            jnp(JArrays.get(this.inputProcessorArray, key)).processEvent(AllBinaryGameLayerManager.getNullInstance(), GameKeyEvent.NONE); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processInput(layerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        do {
            let size: i32 = jnn(this.list).size(); if (JThrowable.pending !== null) break;
            let key: i32 = 0;
            for (let index: i32 = 0; index < size; index++) {
                let gameKeyEvent: GameKeyEvent | null = changetype<GameKeyEvent | null>(jnn(this.list).get(index)); if (JThrowable.pending !== null) break;
                { const jt = jnn(gameKeyEvent).getKey(); if (JThrowable.pending !== null) break; key = jt; }; if (JThrowable.pending !== null) break;
                this.processInputKey(key); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            if (this.isSingleKeyProcessing) {
                this.clear(); if (JThrowable.pending !== null) break;
            } else {
                this.update(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.gameInputStrings!.PROCESS_INPUT, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getSelectedBasicArrayList(): BasicArrayList | null {
        return this.selectedRTSLayersList;
    }
    

    addSelectedRTSLayer(selectedLayer: RTSLayer | null): void {
        if (JThrowable.pending !== null) return;
        { const jt = jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance(); if (JThrowable.pending !== null) return; this.paintSelectedRTSLayersList = jt; }; if (JThrowable.pending !== null) return;
        if (selectedLayer == CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return;
            this.deselectAll(); if (JThrowable.pending !== null) return;
            this.selectedRTSLayersList!.clear(); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            if (!this.selectedRTSLayersList!.contains(selectedLayer)) { if (JThrowable.pending !== null) return;
                this.selectedRTSLayersList!.add(selectedLayer); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.paintSelectedRTSLayersList = this.selectedRTSLayersList;
    }
    

    setSelectedRTSLayer(selectedLayer: CollidableDestroyableDamageableLayer | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append("Selected Layer: "); if (JThrowable.pending !== null) return;
        if (selectedLayer != null) {
            stringBuffer!.append(selectedLayer!.getName()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "setSelectedRTSLayer"); if (JThrowable.pending !== null) return;
        { const jt = jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance(); if (JThrowable.pending !== null) return; this.paintSelectedRTSLayersList = jt; }; if (JThrowable.pending !== null) return;
        this.selectRTSLayerVisitorInterface!.visit_1_Object(selectedLayer); if (JThrowable.pending !== null) return;
        this.deselectAll(); if (JThrowable.pending !== null) return;
        if (this.selectedRTSLayersList!.size() > 0) { if (JThrowable.pending !== null) return;
            jnp(this.getPreSelectedRTSLayersList()).clear(); if (JThrowable.pending !== null) return;
            let tempList: BasicArrayList | null = this.getPreSelectedRTSLayersList(); if (JThrowable.pending !== null) return;
            this.preSelectedRTSLayersList = this.selectedRTSLayersList;
            this.selectedRTSLayersList = tempList;
            this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Preselected: ")).append(JObject.jtoString(this.preSelectedRTSLayersList))), this, "setSelectedRTSLayer"); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (selectedLayer != CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return;
            this.selectedRTSLayersList!.add(selectedLayer); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.paintSelectedRTSLayersList = this.selectedRTSLayersList;
    }
    

    getLastSelectedRtsLayer(): CollidableDestroyableDamageableLayer | null {
        if (JThrowable.pending !== null) return null;
        if (this.isAnyRTSLayerSelected()) { if (JThrowable.pending !== null) return null;
            return changetype<CollidableDestroyableDamageableLayer | null>(this.selectedRTSLayersList!.get(this.selectedRTSLayersList!.size() - 1));
        } else { if (JThrowable.pending !== null) return null;
            return CollidableDestroyableDamageableLayer.getNullInstance();
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    selectAllPreselected(): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append("Select all Preselected: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(JObject.jtoString(this.preSelectedRTSLayersList)); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "selectAllPreselected"); if (JThrowable.pending !== null) return;
        for (let index: i32 = this.preSelectedRTSLayersList!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(this.preSelectedRTSLayersList!.get(index)); if (JThrowable.pending !== null) return;
            rtsLayer!.select(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    deselectAllPreselected(): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append("Deselect all Preselected: "); if (JThrowable.pending !== null) return;
        stringBuffer!.append(JObject.jtoString(this.preSelectedRTSLayersList)); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "deselectAllPreselected"); if (JThrowable.pending !== null) return;
        for (let index: i32 = this.preSelectedRTSLayersList!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(this.preSelectedRTSLayersList!.get(index)); if (JThrowable.pending !== null) return;
            rtsLayer!.deselect(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.preSelectedRTSLayersList!.clear(); if (JThrowable.pending !== null) return;
    }
    

    deselectAll(): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = this.selectedRTSLayersList!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(this.selectedRTSLayersList!.get(index)); if (JThrowable.pending !== null) return;
            rtsLayer!.deselect(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    isAnyRTSLayerSelected(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.selectedRTSLayersList!.size() == 0) { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return true;
    }
    

    getPaintSelectedRTSLayersList(): BasicArrayList | null {
        return this.paintSelectedRTSLayersList;
    }
    

    getPreSelectedRTSLayersList(): BasicArrayList | null {
        return this.preSelectedRTSLayersList;
    }
}

