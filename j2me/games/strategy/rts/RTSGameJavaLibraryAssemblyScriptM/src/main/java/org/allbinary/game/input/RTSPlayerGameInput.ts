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
// import javax.microedition.lcdui.Graphics
// import org.allbinary.game.input.form.RTSFormInput
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.RTSLayerInfoPaintable
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.InputFeatureFactory
// import org.allbinary.game.displayable.canvas.AllBinaryGameCanvas
// import org.allbinary.game.input.event.GameKeyEvent
// import org.allbinary.game.input.form.NullRTSFormInputFactory
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.game.layer.NullRTSLayer
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.displayable.event.DisplayChangeEvent
// import org.allbinary.input.motion.gesture.observer.MotionGestureEvent
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.media.audio.SecondaryPlayerQueueFactory
// import org.allbinary.media.audio.SelectSound
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory
// import org.allbinary.string.CommonLabels

@global export class RTSPlayerGameInput extends PlayerGameInput {

    jclassName(): string {
        return "org.allbinary.game.input.RTSPlayerGameInput";
    }
    inputProcessorArray: StaticArray<GameInputProcessor | null> | null = null;
    removeInputProcessorArray: StaticArray<GameInputProcessor | null> | null = null;
    inputList: BasicArrayList | null = null;
    isSingleKeyProcessing: bool = false;
    gameCanvas: AllBinaryGameCanvas | null = null;
    motionGestureInputList: BasicArrayList | null = null;
    scrollPlayerGameInput: ScrollMapPlayerGameInput | null = null;
    selectedRTSLayerPlayerGameInput: SelectedRTSLayersPlayerGameInput | null = null;
    towerInfoPaintable: RTSLayerInfoPaintable | null = null;
    rtsPlayerLayerInterface: RTSPlayerLayerInterface | null = null;
    layerPositionFinderInterface: LayerPositionFinderInterface | null = null;
    selectedRtsFormInput: RTSFormInput | null = null;

    jfields_RTSPlayerGameInput(): void {
    this.inputProcessorArray = new StaticArray<GameInputProcessor | null>(InputFactory.getInstance()!.MAX);
    this.removeInputProcessorArray = new StaticArray<GameInputProcessor | null>(InputFactory.getInstance()!.MAX);
    
    this.isSingleKeyProcessing = Features.getInstance()!.isFeature(InputFeatureFactory.getInstance()!.SINGLE_KEY_REPEAT_PRESS) || Features.getInstance()!.isFeature(InputFeatureFactory.getInstance()!.SINGLE_KEY_PRESS);
    
    this.motionGestureInputList = new BasicArrayListD().jinit_BasicArrayListD_0();
    
    
    
    
    
    this.selectedRtsFormInput = NullRTSFormInputFactory.getInstance();
    }
    

    jinit_RTSPlayerGameInput_7(gameCanvas: AllBinaryGameCanvas | null, inputList: BasicArrayList | null, playerInputId: i32, towerInfoPaintable: RTSLayerInfoPaintable | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerPositionFinderInterface: LayerPositionFinderInterface | null, selectRTSLayerVisitorFactoryInterface: SelectRTSLayerVisitorFactoryInterface | null): RTSPlayerGameInput {
        super.jinit_PlayerGameInput_3(inputList, new BasicArrayListD().jinit_BasicArrayListD_0(), playerInputId);
        this.jfields_RTSPlayerGameInput();
        this.initInputProcessors(); if (JThrowable.pending !== null) return this;
        this.gameCanvas = gameCanvas;
        this.inputList = inputList;
        this.towerInfoPaintable = towerInfoPaintable;
        this.rtsPlayerLayerInterface = rtsPlayerLayerInterface;
        this.selectedRTSLayerPlayerGameInput = new SelectedRTSLayersPlayerGameInput().jinit_SelectedRTSLayersPlayerGameInput_5(this.getRTSLayerInfoPaintable(), this.getRtsPlayerLayerInterface(), this.inputList, playerInputId, selectRTSLayerVisitorFactoryInterface); if (JThrowable.pending !== null) return this;
        if (changetype<Object | null>(this.rtsPlayerLayerInterface) != changetype<Object | null>(NullRTSLayer.NULL_RTS_LAYER)) {
            this.setSelectedRtsFormInput(this.rtsPlayerLayerInterface!.getRTSFormInput()); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(this.gameCanvas!.getLayerManager()); if (JThrowable.pending !== null) return this;
        let geographicMapInterface: BasicGeographicMap | null = geographicMapCompositeInterface!.getGeographicMapInterface()![0]; if (JThrowable.pending !== null) return this;
        this.scrollPlayerGameInput = new ScrollMapPlayerGameInput().jinit_ScrollMapPlayerGameInput_3(geographicMapInterface, this.inputList, playerInputId); if (JThrowable.pending !== null) return this;
        this.layerPositionFinderInterface = layerPositionFinderInterface;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        this.selectedRTSLayerPlayerGameInput!.setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
        if (this.selectedRtsFormInput != NullRTSFormInputFactory.getInstance()) {
            this.selectedRtsFormInput!.setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    onDisplayChangeEvent(displayChangeEvent: DisplayChangeEvent | null): void {
        do {
            this.logUtil!.putF(this.commonStrings!.START, this, "onDisplayChangeEvent"); if (JThrowable.pending !== null) break;
            this.getRTSLayerInfoPaintable()!.update(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "onDisplayChangeEvent", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    left(): void {
        this.rtsPlayerLayerInterface!.getCurrentScrollSelectionForm()!.processInputKey(Canvas.LEFT); if (JThrowable.pending !== null) return;
    }
    

    right(): void {
        this.rtsPlayerLayerInterface!.getCurrentScrollSelectionForm()!.processInputKey(Canvas.RIGHT); if (JThrowable.pending !== null) return;
    }
    

    initInputProcessors(): void {
        this.inputProcessorArray![Canvas.LEFT] = new RTSPlayerLeftGameInputProcessor().jinit_RTSPlayerLeftGameInputProcessor_1(this); if (JThrowable.pending !== null) return;
        this.inputProcessorArray![Canvas.KEY_NUM0] = this.inputProcessorArray![Canvas.LEFT];
        this.inputProcessorArray![Canvas.RIGHT] = new RTSPlayerRightGameInputProcessor().jinit_RTSPlayerRightGameInputProcessor_1(this); if (JThrowable.pending !== null) return;
        this.inputProcessorArray![Canvas.KEY_POUND] = this.inputProcessorArray![Canvas.RIGHT];
        this.removeInputProcessorArray![Canvas.KEY_NUM1] = new RTSPlayerFireGameInputProcessor().jinit_RTSPlayerFireGameInputProcessor_1(this); if (JThrowable.pending !== null) return;
        this.removeInputProcessorArray![Canvas.KEY_NUM3] = this.removeInputProcessorArray![Canvas.KEY_NUM1];
        this.removeInputProcessorArray![Canvas.KEY_NUM3] = this.removeInputProcessorArray![Canvas.KEY_NUM1];
        this.removeInputProcessorArray![Canvas.LEFT] = this.removeInputProcessorArray![Canvas.KEY_NUM1];
        this.removeInputProcessorArray![Canvas.RIGHT] = this.removeInputProcessorArray![Canvas.KEY_NUM1];
        this.removeInputProcessorArray![Canvas.KEY_NUM0] = this.removeInputProcessorArray![Canvas.KEY_NUM1];
        this.removeInputProcessorArray![Canvas.KEY_POUND] = this.removeInputProcessorArray![Canvas.KEY_NUM1];
        GameInputProcessorUtil.init(this.inputProcessorArray); if (JThrowable.pending !== null) return;
        GameInputProcessorUtil.init(this.removeInputProcessorArray); if (JThrowable.pending !== null) return;
    }
    

    processInput(layerManager: AllBinaryLayerManager | null): void {
        do {
            this.processMotionInput(layerManager); if (JThrowable.pending !== null) break;
            let size: i32 = this.inputList!.size(); if (JThrowable.pending !== null) break;
            let key: i32 = 0;
            for (let index: i32 = 0; index < size; index++) {
                let gameKeyEvent: GameKeyEvent | null = changetype<GameKeyEvent | null>(this.inputList!.get(index)); if (JThrowable.pending !== null) break;
                key = gameKeyEvent!.getKey(); if (JThrowable.pending !== null) break;
                this.getScrollPlayerGameInput()!.processInputKey(key); if (JThrowable.pending !== null) break;
                this.getSelectedBuildingPlayerGameInput()!.processInputKey(key); if (JThrowable.pending !== null) break;
                this.inputProcessorArray![key]!.processEvent(layerManager, gameKeyEvent); if (JThrowable.pending !== null) break;
                this.removeInputProcessorArray![key]!.processEvent(layerManager, gameKeyEvent); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            if (this.isIsSingleKeyProcessing()) {
                this.clear(); if (JThrowable.pending !== null) break;
            } else {
                this.update(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.gameInputStrings!.PROCESS_INPUT, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processMotionInput(layerManager: AllBinaryLayerManager | null): void {
    }
    

    select(motionGestureEvent: MotionGestureEvent | null): void {
        let point: GPoint | null = motionGestureEvent!.getCurrentPoint(); if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(this.gameCanvas!.getLayerManager()); if (JThrowable.pending !== null) return;
        let geographicMapInterface: BasicGeographicMap | null = geographicMapCompositeInterface!.getGeographicMapInterface()![0]; if (JThrowable.pending !== null) return;
        let allBinaryTiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        let x: i32 = point!.getX() + allBinaryTiledLayer!.getXP(); if (JThrowable.pending !== null) return;
        let y: i32 = point!.getY() + allBinaryTiledLayer!.getYP(); if (JThrowable.pending !== null) return;
        let geographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXYNoThrow(x, y); if (JThrowable.pending !== null) return;
        if (geographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            SecondaryPlayerQueueFactory.getInstance()!.add(SelectSound.getInstance()); if (JThrowable.pending !== null) return;
            let layer: AllBinaryLayer | null = this.layerPositionFinderInterface!.getLayerInterface(geographicMapCellPosition); if (JThrowable.pending !== null) return;
            if (layer == AllBinaryLayer.NULL_ALLBINARY_LAYER) {
                layer = CollidableDestroyableDamageableLayer.getNullInstance(); if (JThrowable.pending !== null) return;
            } else {
                geographicMapCellPosition = geographicMapInterface!.getCellPositionAtXY(layer!.getXP(), layer!.getYP()); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            let foundRTSLayer: CollidableDestroyableDamageableLayer | null = changetype<CollidableDestroyableDamageableLayer | null>(layer);
            this.setSelectedRTSLayer(foundRTSLayer, geographicMapCellPosition); if (JThrowable.pending !== null) return;
        } else {
            let commonLabels: CommonLabels | null = CommonLabels.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.putF(JObject.jtoString(new StringMaker().jinit_StringMaker_0()!.append("Off Of Map -")!.append(commonLabels!.WIDTH_LABEL)!.appendint(allBinaryTiledLayer!.getWidth())!.append(commonLabels!.HEIGHT_LABEL)!.appendint(allBinaryTiledLayer!.getHeight())), this, "select"); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setSelectedRTSLayer(rtsLayer: CollidableDestroyableDamageableLayer | null, geographicMapCellPosition: GeographicMapCellPosition | null): void {
        this.getSelectedBuildingPlayerGameInput()!.setSelectedRTSLayer(rtsLayer); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        let geographicMapCellPosition: GeographicMapCellPosition | null = this.getSelectedRtsFormInput()!.getSelectedGeographicCellPosition(); if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(this.gameCanvas!.getLayerManager()); if (JThrowable.pending !== null) return;
        let geographicMapInterface: BasicGeographicMap | null = geographicMapCompositeInterface!.getGeographicMapInterface()![0]; if (JThrowable.pending !== null) return;
        let allBinaryTiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        graphics!.setColor(BasicColorFactory.getInstance()!.GREEN!.intValue()); if (JThrowable.pending !== null) return;
        let list: BasicArrayList | null = this.getSelectedBuildingPlayerGameInput()!.getPaintSelectedRTSLayersList(); if (JThrowable.pending !== null) return;
        let width: i32 = 0;
        let height: i32 = 0;
        if (list!.size() > 0) {
            for (let index: i32 = list!.size() - 1; index >= 0; index--) {
                let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(list!.get(index)); if (JThrowable.pending !== null) return;
                width = rtsLayer!.getWidth(); if (JThrowable.pending !== null) return;
                height = rtsLayer!.getHeight(); if (JThrowable.pending !== null) return;
                graphics!.drawRect(rtsLayer!.getXP() - allBinaryTiledLayer!.getXP(), rtsLayer!.getYP() - allBinaryTiledLayer!.getYP(), width, height); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else if (geographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            let point: GPoint | null = geographicMapCellPosition!.getPoint(); if (JThrowable.pending !== null) return;
            width = allBinaryTiledLayer!.getCellWidth(); if (JThrowable.pending !== null) return;
            height = allBinaryTiledLayer!.getCellHeight(); if (JThrowable.pending !== null) return;
            graphics!.drawRect(point!.getX() - allBinaryTiledLayer!.getXP(), point!.getY() - allBinaryTiledLayer!.getYP(), width, height); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    updatePaintable(): void {
    }
    

    getSelectedBuildingPlayerGameInput(): SelectedRTSLayersPlayerGameInput | null {
        return this.selectedRTSLayerPlayerGameInput;
    }
    

    getSelectedRtsFormInput(): RTSFormInput | null {
        return this.selectedRtsFormInput;
    }
    

    setSelectedRtsFormInput(selectedRtsFormInput: RTSFormInput | null): void {
        this.logUtil!.putF(JObject.jtoString(new StringMaker().jinit_StringMaker_0()!.append("RTSFormInput: ")!.append(StringUtil.getInstance()!.toString1(selectedRtsFormInput))), this, "setSelectedRtsFormInput"); if (JThrowable.pending !== null) return;
        this.selectedRtsFormInput = selectedRtsFormInput;
    }
    

    getRtsPlayerLayerInterface(): RTSPlayerLayerInterface | null {
        return this.rtsPlayerLayerInterface;
    }
    

    getRTSLayerInfoPaintable(): RTSLayerInfoPaintable | null {
        return this.towerInfoPaintable;
    }
    

    getMotionGestureInputList(): BasicArrayList | null {
        return this.motionGestureInputList;
    }
    

    getGameCanvas(): AllBinaryGameCanvas | null {
        return this.gameCanvas;
    }
    

    isIsSingleKeyProcessing(): bool {
        return this.isSingleKeyProcessing;
    }
    

    getScrollPlayerGameInput(): ScrollMapPlayerGameInput | null {
        return this.scrollPlayerGameInput;
    }
}

