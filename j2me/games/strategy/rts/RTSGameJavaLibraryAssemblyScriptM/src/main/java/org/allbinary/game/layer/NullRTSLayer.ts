/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// import org.allbinary.game.ag.layer.hud.basic.notification.GameNotificationHud
// import org.allbinary.game.combat.destroy.event.DestroyedEvent
// import org.allbinary.game.input.PlayerGameInput
// import org.allbinary.game.input.form.NullRTSFormInputFactory
// import org.allbinary.game.input.form.RTSFormInput
// import org.allbinary.game.layer.capital.Capital
// import org.allbinary.graphics.form.ScrollSelectionForm
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.media.audio.Sound

@global export class NullRTSLayer extends NullPathFindingLayer implements RTSPlayerLayerInterface, BuildMenuCompositeInterface, PlayerGameInputCompositeInterface, DestroyedEventListenerInterface, TickableInterface, PathFindingLayerInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.NullRTSLayer";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullRTSLayer.jclinitDone) return;
        const jsaved = JThrowable.take(); NullRTSLayer.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullRTSLayer.jclinitDone = true;
        NullRTSLayer.jclinit_NULL_RTS_LAYER(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_RTS_LAYER: NullRTSLayer | null = null;
    static get NULL_RTS_LAYER(): NullRTSLayer | null {
        NullRTSLayer.jclinit();
        return NullRTSLayer.jv_NULL_RTS_LAYER;
    }
    static set NULL_RTS_LAYER(value: NullRTSLayer | null) {
        NullRTSLayer.jclinit();
        NullRTSLayer.jv_NULL_RTS_LAYER = value;
    }
    static jclinit_NULL_RTS_LAYER(): void {
        NullRTSLayer.jv_NULL_RTS_LAYER = new NullRTSLayer().jinit_NullRTSLayer_0();
    }

    jinit_NullRTSLayer_0(): NullRTSLayer {
        super.jinit_NullPathFindingLayer_0();
        return this;
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    processInput(layerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    initInputProcessors(): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getGameNotificationHud(): GameNotificationHud | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getCurrentScrollSelectionForm(): ScrollSelectionForm | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    setCurrentScrollSelectionForm(currentScrollSelectionForm: ScrollSelectionForm | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getBuildingScrollSelectionForm(): ScrollSelectionForm | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getPlayerGameInput(): PlayerGameInput | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    onDestroyed(destroyedEvent: DestroyedEvent | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    processTick(allBinaryLayerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getCapital(): Capital | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getRTSFormInput(): RTSFormInput | null {
        if (JThrowable.pending !== null) return null;
        return NullRTSFormInputFactory.getInstance();
    }
    

    add(sound: Sound | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getPlayerOwnedRTSLayers(): PlayerOwnedRTSLayers | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    implmentsArtificialIntelligenceCompositeInterface(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
}

