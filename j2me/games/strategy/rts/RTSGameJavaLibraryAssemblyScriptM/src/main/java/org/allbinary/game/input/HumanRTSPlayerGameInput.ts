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
// import javax.microedition.lcdui.Graphics
// import org.allbinary.game.input.form.RTSFormInput
// import org.allbinary.game.layer.MultiSelectPaintable
// import org.allbinary.game.layer.RTSGameStrings
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.RTSLayerInfoPaintable
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.game.state.GameStateFactory
// import org.allbinary.input.motion.button.EndLevelNoBuildingSelectedTouchButtonsBuilder
// import org.allbinary.input.motion.button.EndLevelTouchButtonsBuilder
// import org.allbinary.input.motion.button.NoBuildingSelectedTouchButtonsBuilder
// import org.allbinary.input.motion.button.RTSTouchButtonsBuilder
// import org.allbinary.media.audio.SelectBuildingSound
// import org.allbinary.util.BasicArrayList
// import org.allbinary.string.CommonSeps
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.game.displayable.canvas.AllBinaryGameCanvas
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.hud.event.GameNotificationEvent
// import org.allbinary.game.layer.hud.event.GameNotificationEventHandler
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.PointFactory
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.form.ScrollSelectionForm
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.graphics.paint.NullInitUpdatePaintable
// import org.allbinary.input.motion.button.TouchButtonsBuilderFactory
// import org.allbinary.input.motion.gesture.MotionGestureInput
// import org.allbinary.input.motion.gesture.TouchMotionGestureFactory
// import org.allbinary.input.motion.gesture.observer.BaseMotionGestureEventListener
// import org.allbinary.input.motion.gesture.observer.BasicMotionGesturesHandler
// import org.allbinary.input.motion.gesture.observer.MotionGestureEvent
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.string.CommonLabels
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.math.RectangleCollisionUtil
// import org.allbinary.media.audio.ErrorSound
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface
// import org.allbinary.view.ViewPositionBase

@global export class HumanRTSPlayerGameInput extends RTSPlayerGameInput implements BaseMotionGestureEventListener {

    jclassName(): string {
        return "org.allbinary.game.input.HumanRTSPlayerGameInput";
    }
    isDragging: bool = false;
    gameStateFactory: GameStateFactory | null = null;
    rectangleCollisionUtil: RectangleCollisionUtil | null = null;
    touchMotionGestureFactory: TouchMotionGestureFactory | null = null;
    PRESSED: MotionGestureInput | null = null;
    RELEASED: MotionGestureInput | null = null;
    touchButtonsBuilderFactory: TouchButtonsBuilderFactory | null = null;
    notYoursGameNotificationEvent: GameNotificationEvent | null = null;
    selectedRtsLayer: CollidableDestroyableDamageableLayer | null = null;
    startPoint: GPoint | null = null;
    endPoint: GPoint | null = null;
    POSSIBLE: string | null = null;
    AT: string | null = null;
    METHOD: string | null = null;
    ADDING: string | null = null;
    SPACE: string | null = null;
    multiSelectPaintable: MultiSelectPaintable | null = null;

    jfields_HumanRTSPlayerGameInput(): void {
    this.isDragging = false;
    this.gameStateFactory = GameStateFactory.getInstance();
    this.rectangleCollisionUtil = RectangleCollisionUtil.getInstance();
    this.touchMotionGestureFactory = TouchMotionGestureFactory.getInstance();
    this.PRESSED = this.touchMotionGestureFactory!.PRESSED;
    this.RELEASED = this.touchMotionGestureFactory!.RELEASED;
    
    
    this.selectedRtsLayer = CollidableDestroyableDamageableLayer.getNullInstance();
    this.startPoint = jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO;
    this.endPoint = jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO;
    this.POSSIBLE = "Possible: ";
    this.AT = "At: ";
    this.METHOD = "makeSelection";
    this.ADDING = "Adding: ";
    this.SPACE = jnp<CommonSeps | null>(CommonSeps.getInstance()).SPACE;
    this.multiSelectPaintable = new MultiSelectPaintable().jinit_MultiSelectPaintable_0();
    }
    

    jinit_HumanRTSPlayerGameInput_8(gameCanvas: AllBinaryGameCanvas | null, inputList: BasicArrayList | null, playerInputId: i32, towerInfoPaintable: RTSLayerInfoPaintable | null, rtsPlayerLayerInterface: RTSPlayerLayerInterface | null, layerPositionFinderInterface: LayerPositionFinderInterface | null, selectRTSLayerVisitorFactoryInterface: SelectRTSLayerVisitorFactoryInterface | null, touchButtonsBuilderFactory: TouchButtonsBuilderFactory | null): HumanRTSPlayerGameInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_RTSPlayerGameInput_7(gameCanvas, inputList, playerInputId, towerInfoPaintable, rtsPlayerLayerInterface, layerPositionFinderInterface, selectRTSLayerVisitorFactoryInterface);
        this.jfields_HumanRTSPlayerGameInput();
        this.touchButtonsBuilderFactory = touchButtonsBuilderFactory;
        let basicColorFactory: BasicColorFactory | null = BasicColorFactory.getInstance(); if (JThrowable.pending !== null) return this;
        { const jt = new GameNotificationEvent().jinit_GameNotificationEvent_5(this, jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).NOT_YOURS, jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(2), basicColorFactory!.PINK, jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE); if (JThrowable.pending !== null) return this; this.notYoursGameNotificationEvent = jt; }; if (JThrowable.pending !== null) return this;
        jnp<BasicMotionGesturesHandler | null>(BasicMotionGesturesHandler.getInstance()).addListenerInterface(this); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(allBinaryGameLayerManager);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
        this.notYoursGameNotificationEvent!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
    }
    

    processDraggingMotionInput(layerManager: AllBinaryLayerManager | null): bool {
        if (JThrowable.pending !== null) return false;
        let motionGestureEvent: MotionGestureEvent | null = changetype<MotionGestureEvent | null>(jnp(this.getMotionGestureInputList()).get(jnp(this.getMotionGestureInputList()).size() - 1)); if (JThrowable.pending !== null) return false;
        let motionGestureInput: MotionGestureInput | null = motionGestureEvent!.getMotionGesture(); if (JThrowable.pending !== null) return false;
        let rtsFormInput: RTSFormInput | null = this.getSelectedRtsFormInput(); if (JThrowable.pending !== null) return false;
        if (motionGestureInput == this.PRESSED) {
            let point: GPoint | null = motionGestureEvent!.getCurrentPoint(); if (JThrowable.pending !== null) return false;
            if (jnp(jnp(this.getRtsPlayerLayerInterface()).getCurrentScrollSelectionForm()).isInForm(point)) { if (JThrowable.pending !== null) return false;
                { const jt = rtsFormInput!.processSticky(this.getSelectedRtsLayer(), this.getRtsPlayerLayerInterface(), layerManager, point); if (JThrowable.pending !== null) return false; this.isDragging = jt; }; if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
        } else if (motionGestureInput == this.RELEASED) {
            let point: GPoint | null = motionGestureEvent!.getCurrentPoint(); if (JThrowable.pending !== null) return false;
            if (jnp(jnp(this.getRtsPlayerLayerInterface()).getCurrentScrollSelectionForm()).isInForm(point)) { if (JThrowable.pending !== null) return false;
                rtsFormInput!.processAtPoint(this.getSelectedRtsLayer(), this.getRtsPlayerLayerInterface(), layerManager, point); if (JThrowable.pending !== null) return false;
            } else { if (JThrowable.pending !== null) return false; if (rtsFormInput!.isStickyItemSelected()) { if (JThrowable.pending !== null) return false;
                let previousRtsFormInput: RTSFormInput | null = rtsFormInput;
                this.select(motionGestureEvent); if (JThrowable.pending !== null) return false;
                jnp(this.getSelectedBuildingPlayerGameInput()).selectAllPreselected(); if (JThrowable.pending !== null) return false;
                previousRtsFormInput!.processAtPoint(this.getSelectedRtsLayer(), this.getRtsPlayerLayerInterface(), layerManager, point); if (JThrowable.pending !== null) return false;
                jnp(this.getSelectedBuildingPlayerGameInput()).deselectAllPreselected(); if (JThrowable.pending !== null) return false;
            } else { if (JThrowable.pending !== null) return false;
                this.select(motionGestureEvent); if (JThrowable.pending !== null) return false;
            } } if (JThrowable.pending !== null) return false;
            rtsFormInput!.setStickyItemSelected(false); if (JThrowable.pending !== null) return false;
            rtsFormInput!.setSelectedStickyItem(ABCustomItem.getNullInstance()); if (JThrowable.pending !== null) return false;
            rtsFormInput!.setSelectedStickyItemIndex(-1); if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    makeSelection(): void {
        if (JThrowable.pending !== null) return;
        let rtsLayerList: BasicArrayList | null = jnp(jnp(this.getRtsPlayerLayerInterface()).getPlayerOwnedRTSLayers()).rtsLayerList; if (JThrowable.pending !== null) return;
        let rectX1: i32 = this.startPoint!.getX(); if (JThrowable.pending !== null) return;
        let rectY1: i32 = this.startPoint!.getY(); if (JThrowable.pending !== null) return;
        let rectX2: i32 = this.endPoint!.getX(); if (JThrowable.pending !== null) return;
        let rectY2: i32 = this.endPoint!.getY(); if (JThrowable.pending !== null) return;
        if (rectX1 > rectX2) {
            rectX2 = rectX1;
            { const jt = this.endPoint!.getX(); if (JThrowable.pending !== null) return; rectX1 = jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (rectY1 > rectY2) {
            rectY2 = rectY1;
            { const jt = this.endPoint!.getY(); if (JThrowable.pending !== null) return; rectY1 = jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.AT); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(rectX1); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(rectY1); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(rectX2); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.SPACE); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(rectY2); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(stringBuffer), this, this.METHOD); if (JThrowable.pending !== null) return;
        let rtsLayer: RTSLayer | null = null;
        for (let index: i32 = rtsLayerList!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            { const jt = changetype<RTSLayer | null>(rtsLayerList!.get(index)); if (JThrowable.pending !== null) return; rtsLayer = jt; }; if (JThrowable.pending !== null) return;
            stringBuffer!.delete_(0, stringBuffer!.length()); if (JThrowable.pending !== null) return;
            let viewPosition: ViewPositionBase | null = rtsLayer!.getViewPosition(); if (JThrowable.pending !== null) return;
            stringBuffer!.append(this.POSSIBLE); if (JThrowable.pending !== null) return;
            stringBuffer!.append(rtsLayer!.getName()); if (JThrowable.pending !== null) return;
            stringBuffer!.append(this.SPACE); if (JThrowable.pending !== null) return;
            stringBuffer!.append(this.AT); if (JThrowable.pending !== null) return;
            stringBuffer!.appendint((viewPosition!.getX() + rtsLayer!.getHalfWidth())); if (JThrowable.pending !== null) return;
            stringBuffer!.append(this.SPACE); if (JThrowable.pending !== null) return;
            stringBuffer!.appendint((viewPosition!.getY() + rtsLayer!.getHalfHeight())); if (JThrowable.pending !== null) return;
            this.logUtil!.putF(JObject.jtoString(stringBuffer), this, this.METHOD); if (JThrowable.pending !== null) return;
            if (this.rectangleCollisionUtil!.isInside(rectX1, rectY1, rectX2, rectY2, viewPosition!.getX() + rtsLayer!.getHalfWidth(), viewPosition!.getY() + rtsLayer!.getHalfHeight())) { if (JThrowable.pending !== null) return;
                this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.ADDING)).append(rtsLayer!.getName())), this, this.METHOD); if (JThrowable.pending !== null) return;
                rtsLayer!.select(); if (JThrowable.pending !== null) return;
                jnp(this.getSelectedBuildingPlayerGameInput()).addSelectedRTSLayer(rtsLayer); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        let gameLayer: CollidableDestroyableDamageableLayer | null = jnp(this.getSelectedBuildingPlayerGameInput()).getLastSelectedRtsLayer(); if (JThrowable.pending !== null) return;
        if (gameLayer != CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return;
            let lastRTSLayer: RTSLayer | null = changetype<RTSLayer | null>(gameLayer);
            if (lastRTSLayer!.getScrollSelectionForm() != ScrollSelectionForm.getNullScrollSelectionForm()) { if (JThrowable.pending !== null) return;
                this.updateForm(lastRTSLayer!.getScrollSelectionForm(), lastRTSLayer!.getRTSFormInput()); if (JThrowable.pending !== null) return;
                this.setSelectedRtsLayer(lastRTSLayer); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.updatePaintable(); if (JThrowable.pending !== null) return;
    }
    

    processSelectionBoxMotionInput(layerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = jnp(this.getMotionGestureInputList()).size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let motionGestureEvent: MotionGestureEvent | null = changetype<MotionGestureEvent | null>(jnp(this.getMotionGestureInputList()).get(index)); if (JThrowable.pending !== null) return;
            let motionGestureInput: MotionGestureInput | null = motionGestureEvent!.getMotionGesture(); if (JThrowable.pending !== null) return;
            let point: GPoint | null = motionGestureEvent!.getCurrentPoint(); if (JThrowable.pending !== null) return;
            if (motionGestureInput == this.touchMotionGestureFactory!.PRESSED) {
                this.startPoint = point;
                this.endPoint = point;
            } else if (motionGestureInput == this.touchMotionGestureFactory!.RELEASED) {
                this.endPoint = point;
                this.makeSelection(); if (JThrowable.pending !== null) return;
                { const jt = jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO; if (JThrowable.pending !== null) return; this.startPoint = jt; }; if (JThrowable.pending !== null) return;
                { const jt = jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO; if (JThrowable.pending !== null) return; this.endPoint = jt; }; if (JThrowable.pending !== null) return;
            } else {
                this.endPoint = point;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processMotionInput(layerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        if (jnp(this.getMotionGestureInputList()).size() > 0) { if (JThrowable.pending !== null) return;
            let endDrag: bool = this.processDraggingMotionInput(layerManager); if (JThrowable.pending !== null) return;
            if (!this.isDragging) {
                this.processSelectionBoxMotionInput(layerManager); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            if (endDrag) {
                this.isDragging = false;
            }
        } if (JThrowable.pending !== null) return;
        jnp(this.getMotionGestureInputList()).clear(); if (JThrowable.pending !== null) return;
    }
    

    setSelectedRtsFormInput(selectedRtsFormInput: RTSFormInput | null): void {
        if (JThrowable.pending !== null) return;
        let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).START)).append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(selectedRtsFormInput))), this, "setSelectedRtsFormInput"); if (JThrowable.pending !== null) return;
        super.setSelectedRtsFormInput(selectedRtsFormInput); if (JThrowable.pending !== null) return;
        this.setSelectedRtsLayer(CollidableDestroyableDamageableLayer.getNullInstance()); if (JThrowable.pending !== null) return;
    }
    

    updateFormForLayer(rtsLayer: RTSLayer | null): void {
        if (JThrowable.pending !== null) return;
        let scrollSelectionForm: ScrollSelectionForm | null = rtsLayer!.getScrollSelectionForm(); if (JThrowable.pending !== null) return;
        if (scrollSelectionForm != ScrollSelectionForm.getNullScrollSelectionForm() && JArrays.get(changetype<GroupInterfaceCompositeInterface | null>(this.getRtsPlayerLayerInterface())!.getGroupInterface(), 0) == JArrays.get(rtsLayer!.getGroupInterface(), 0)) { if (JThrowable.pending !== null) return;
            this.updateForm(scrollSelectionForm, rtsLayer!.getRTSFormInput()); if (JThrowable.pending !== null) return;
            jnp(this.getSelectedBuildingPlayerGameInput()).setSelectedRTSLayer(CollidableDestroyableDamageableLayer.getNullInstance()); if (JThrowable.pending !== null) return;
            this.setSelectedRtsLayer(rtsLayer); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            jnp(this.getRtsPlayerLayerInterface()).setCurrentScrollSelectionForm(jnp(this.getRtsPlayerLayerInterface()).getBuildingScrollSelectionForm()); if (JThrowable.pending !== null) return;
            this.setSelectedRtsFormInput(jnp(this.getRtsPlayerLayerInterface()).getRTSFormInput()); if (JThrowable.pending !== null) return;
            jnp(this.getSelectedBuildingPlayerGameInput()).setSelectedRTSLayer(CollidableDestroyableDamageableLayer.getNullInstance()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    updateForm(scrollSelectionForm: ScrollSelectionForm | null, rtfFormInput: RTSFormInput | null): void {
        if (JThrowable.pending !== null) return;
        jnp(this.getRtsPlayerLayerInterface()).setCurrentScrollSelectionForm(scrollSelectionForm); if (JThrowable.pending !== null) return;
        this.setSelectedRtsFormInput(rtfFormInput); if (JThrowable.pending !== null) return;
    }
    

    setSelectedRTSLayer(rtSLayer: CollidableDestroyableDamageableLayer | null, geographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        if (rtSLayer != CollidableDestroyableDamageableLayer.getNullInstance() && JArrays.get(changetype<GroupInterfaceCompositeInterface | null>(this.getRtsPlayerLayerInterface())!.getGroupInterface(), 0) != JArrays.get(rtSLayer!.getGroupInterface(), 0)) { if (JThrowable.pending !== null) return;
            jnp(this.getRtsPlayerLayerInterface()).add(ErrorSound.getInstance()); if (JThrowable.pending !== null) return;
            jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).fireEvent(this.notYoursGameNotificationEvent); if (JThrowable.pending !== null) return;
            return;
        } if (JThrowable.pending !== null) return;
        let gameCanvas: AllBinaryGameCanvas | null = this.getGameCanvas(); if (JThrowable.pending !== null) return;
        if (rtSLayer != CollidableDestroyableDamageableLayer.getNullInstance()) { if (JThrowable.pending !== null) return;
            jnp(this.getRtsPlayerLayerInterface()).add(SelectBuildingSound.getInstance()); if (JThrowable.pending !== null) return;
            let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(rtSLayer);
            rtsLayer!.select(); if (JThrowable.pending !== null) return;
            this.updateFormForLayer(rtsLayer); if (JThrowable.pending !== null) return;
            if (gameCanvas!.getGameState() == this.gameStateFactory!.PLAYING_GAME_STATE) { if (JThrowable.pending !== null) return;
                if (rtsLayer!.isSelfUpgradeable()) { if (JThrowable.pending !== null) return;
                    gameCanvas!.updateCurrentTouchInputFactory(new RTSTouchButtonsBuilder().jinit_RTSTouchButtonsBuilder_0()); if (JThrowable.pending !== null) return;
                } else { if (JThrowable.pending !== null) return;
                    gameCanvas!.updateCurrentTouchInputFactory(new NoBuildingSelectedTouchButtonsBuilder().jinit_NoBuildingSelectedTouchButtonsBuilder_0()); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                let endLevelTouchButtonsBuilder: EndLevelTouchButtonsBuilder | null = new EndLevelTouchButtonsBuilder().jinit_EndLevelTouchButtonsBuilder_0(); if (JThrowable.pending !== null) return;
                if (this.touchButtonsBuilderFactory != null) {
                    endLevelTouchButtonsBuilder!.add(this.touchButtonsBuilderFactory!.getInstance()); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
                gameCanvas!.updateCurrentTouchInputFactory(endLevelTouchButtonsBuilder); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            this.logUtil!.putF("Set Player Default Form", this, "setSelectedRTSLayer"); if (JThrowable.pending !== null) return;
            jnp(this.getRtsPlayerLayerInterface()).setCurrentScrollSelectionForm(jnp(this.getRtsPlayerLayerInterface()).getBuildingScrollSelectionForm()); if (JThrowable.pending !== null) return;
            this.setSelectedRtsFormInput(jnp(this.getRtsPlayerLayerInterface()).getRTSFormInput()); if (JThrowable.pending !== null) return;
            jnp(this.getSelectedBuildingPlayerGameInput()).setSelectedRTSLayer(CollidableDestroyableDamageableLayer.getNullInstance()); if (JThrowable.pending !== null) return;
            if (gameCanvas!.getGameState() == this.gameStateFactory!.PLAYING_GAME_STATE) { if (JThrowable.pending !== null) return;
                gameCanvas!.updateCurrentTouchInputFactory(new NoBuildingSelectedTouchButtonsBuilder().jinit_NoBuildingSelectedTouchButtonsBuilder_0()); if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                let endLevelNoBuildingSelectedTouchButtonsBuilder: EndLevelNoBuildingSelectedTouchButtonsBuilder | null = new EndLevelNoBuildingSelectedTouchButtonsBuilder().jinit_EndLevelNoBuildingSelectedTouchButtonsBuilder_0(); if (JThrowable.pending !== null) return;
                if (this.touchButtonsBuilderFactory != null) {
                    endLevelNoBuildingSelectedTouchButtonsBuilder!.add(this.touchButtonsBuilderFactory!.getInstance()); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
                gameCanvas!.updateCurrentTouchInputFactory(endLevelNoBuildingSelectedTouchButtonsBuilder); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        jnp(this.getSelectedRtsFormInput()).setSelectedGeographicCellPosition(geographicMapCellPosition); if (JThrowable.pending !== null) return;
        jnp(this.getSelectedBuildingPlayerGameInput()).setSelectedRTSLayer(rtSLayer); if (JThrowable.pending !== null) return;
        this.updatePaintable(); if (JThrowable.pending !== null) return;
    }
    

    updatePaintable(): void {
        if (JThrowable.pending !== null) return;
        let list: BasicArrayList | null = jnp(this.getSelectedBuildingPlayerGameInput()).getSelectedBasicArrayList(); if (JThrowable.pending !== null) return;
        if (list!.size() > 1) { if (JThrowable.pending !== null) return;
            let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(this.getGameCanvas()); if (JThrowable.pending !== null) return;
            let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
            this.multiSelectPaintable!.setBasicColorP(geographicMapInterface!.getForegroundBasicColor()); if (JThrowable.pending !== null) return;
            this.multiSelectPaintable!.update_1(list); if (JThrowable.pending !== null) return;
            jnp(this.getRTSLayerInfoPaintable()).updateRTSLayerInfoSelection(this.multiSelectPaintable); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return; if (list!.size() == 1) { if (JThrowable.pending !== null) return;
            let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(list!.get(0)); if (JThrowable.pending !== null) return;
            jnp(this.getRTSLayerInfoPaintable()).updateRTSLayerInfoSelection(rtsLayer!.createHudPaintable()); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            jnp(this.getRTSLayerInfoPaintable()).updateRTSLayerInfoInit(NullInitUpdatePaintable.getInstance()); if (JThrowable.pending !== null) return;
        } } if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.paint(graphics); if (JThrowable.pending !== null) return;
        if (this.startPoint != jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO && this.endPoint != jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO) { if (JThrowable.pending !== null) return;
            graphics!.setColor(jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).RED!.intValue()); if (JThrowable.pending !== null) return;
            let rectX1: i32 = this.startPoint!.getX(); if (JThrowable.pending !== null) return;
            let rectY1: i32 = this.startPoint!.getY(); if (JThrowable.pending !== null) return;
            let rectX2: i32 = this.endPoint!.getX(); if (JThrowable.pending !== null) return;
            let rectY2: i32 = this.endPoint!.getY(); if (JThrowable.pending !== null) return;
            if (rectX1 > rectX2) {
                rectX2 = rectX1;
                { const jt = this.endPoint!.getX(); if (JThrowable.pending !== null) return; rectX1 = jt; }; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            if (rectY1 > rectY2) {
                rectY2 = rectY1;
                { const jt = this.endPoint!.getY(); if (JThrowable.pending !== null) return; rectY1 = jt; }; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            graphics!.drawRect(rectX1, rectY1, rectX2 - rectX1, rectY2 - rectY1); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    onMotionGestureEvent(motionGestureEvent: MotionGestureEvent | null): void {
        if (JThrowable.pending !== null) return;
        jnp(this.getMotionGestureInputList()).add(motionGestureEvent); if (JThrowable.pending !== null) return;
    }
    

    onScrolledMotionGestureEvent(motionGestureEvent: MotionGestureEvent | null): void {
    }
    

    getSelectedRtsLayer(): CollidableDestroyableDamageableLayer | null {
        return this.selectedRtsLayer;
    }
    

    setSelectedRtsLayer(selectedRtsLayer: CollidableDestroyableDamageableLayer | null): void {
        if (JThrowable.pending !== null) return;
        this.selectedRtsLayer = selectedRtsLayer;
    }
}

