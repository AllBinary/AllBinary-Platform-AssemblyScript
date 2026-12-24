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
// package org.allbinary.game.layer
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.logic.java.character.CharArrayFactory
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.input.motion.button.CommonButtons

@global export class UpgradableRTSLayerHudPaintable extends SelectionHudPaintable {

    jclassName(): string {
        return "org.allbinary.game.layer.UpgradableRTSLayerHudPaintable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (UpgradableRTSLayerHudPaintable.jclinitDone) return;
        const jsaved = JThrowable.take(); UpgradableRTSLayerHudPaintable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        UpgradableRTSLayerHudPaintable.jclinitDone = true;
        UpgradableRTSLayerHudPaintable.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: UpgradableRTSLayerHudPaintable | null = null;
    static get instance(): UpgradableRTSLayerHudPaintable | null {
        UpgradableRTSLayerHudPaintable.jclinit();
        return UpgradableRTSLayerHudPaintable.jv_instance;
    }
    static set instance(value: UpgradableRTSLayerHudPaintable | null) {
        UpgradableRTSLayerHudPaintable.jclinit();
        UpgradableRTSLayerHudPaintable.jv_instance = value;
    }
    static jclinit_instance(): void {
        UpgradableRTSLayerHudPaintable.jv_instance = new UpgradableRTSLayerHudPaintable().jinit_UpgradableRTSLayerHudPaintable_0();
    }
    PERCENT: string | null = null;
    rtsLayer: CollidableDestroyableDamageableLayer | null = null;
    costY: i32 = 0;
    costY1: i32 = 0;
    percentCompleteX2: i32 = 0;
    rtsLayerCompositePaintableLateInit: RTSLayerCompositePaintable | null = null;
    charHeight: i32 = 0;
    charWidth: i32 = 0;
    percentComplete: i32 = 0;
    percentCompleteX: i32 = 0;
    percentCompleteArray: StaticArray<u16> | null = null;
    currentTotalDigits: i32 = 0;

    jfields_UpgradableRTSLayerHudPaintable(): void {
    this.PERCENT = "%";
    this.rtsLayer = CollidableDestroyableDamageableLayer.getNullInstance();
    this.costY = 0;
    this.costY1 = 0;
    this.percentCompleteX2 = 0;
    this.rtsLayerCompositePaintableLateInit = null;
    this.charHeight = 0;
    this.charWidth = 0;
    this.percentComplete = 0;
    this.percentCompleteX = 0;
    this.percentCompleteArray = jnp<CharArrayFactory | null>(CharArrayFactory.getInstance()).getZeroCharArray();
    this.currentTotalDigits = 0;
    }
    

    static getInstance(): UpgradableRTSLayerHudPaintable | null {
        return UpgradableRTSLayerHudPaintable.instance;
    }
    

    jinit_UpgradableRTSLayerHudPaintable_0(): UpgradableRTSLayerHudPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_SelectionHudPaintable_0();
        this.jfields_UpgradableRTSLayerHudPaintable();
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.updateMeasurement(graphics); if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = font!.getHeight(); if (JThrowable.pending !== null) return; this.charHeight = jt; }; if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.defaultCharWidth(font); if (JThrowable.pending !== null) return; this.charWidth = jt; }; if (JThrowable.pending !== null) return;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        super.update(); if (JThrowable.pending !== null) return;
        let commonButtons: CommonButtons | null = CommonButtons.getInstance(); if (JThrowable.pending !== null) return;
        this.costY = (this.y + commonButtons!.STANDARD_BUTTON_SIZE);
        this.costY1 = (this.y + commonButtons!.STANDARD_BUTTON_SIZE - this.charHeight);
        this.percentCompleteX2 = this.imageX + commonButtons!.STANDARD_BUTTON_SIZE - this.charWidth;
        let displayInfoSingleton: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return;
        if (displayInfoSingleton!.getLastWidth() > 320) { if (JThrowable.pending !== null) return;
            { const jt = new UpgradableWideRTSLayerPaintable().jinit_UpgradableWideRTSLayerPaintable_1(this); if (JThrowable.pending !== null) return; this.rtsLayerCompositePaintableLateInit = jt; }; if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            { const jt = new RTSLayerCompositePaintable().jinit_RTSLayerCompositePaintable_1(this); if (JThrowable.pending !== null) return; this.rtsLayerCompositePaintableLateInit = jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    updateSelectionInfo(): void {
        if (JThrowable.pending !== null) return;
        let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(this.getRtsLayer()); if (JThrowable.pending !== null) return;
        this.rtsLayerCompositePaintableLateInit!.update(rtsLayer); if (JThrowable.pending !== null) return;
        this.setAnimationInterface(rtsLayer!.getVerticleBuildAnimationInterface()); if (JThrowable.pending !== null) return;
        this.setName(rtsLayer!.getName()); if (JThrowable.pending !== null) return;
    }
    

    updateInfo(): void {
        if (JThrowable.pending !== null) return;
        let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(this.getRtsLayer()); if (JThrowable.pending !== null) return;
        { const jt = rtsLayer!.getPercentComplete(); if (JThrowable.pending !== null) return; this.percentComplete = jt; }; if (JThrowable.pending !== null) return;
        if (this.percentComplete < 10) {
            this.percentCompleteX = 32;
        } else if (this.percentComplete < 100) {
            this.percentCompleteX = 24;
        } else {
            this.percentCompleteX = 16;
        }
        { const jt = jnp(this.getPrimitiveLongUtil()).getCharArray(this.percentComplete); if (JThrowable.pending !== null) return; this.percentCompleteArray = jt; }; if (JThrowable.pending !== null) return;
        { const jt = jnp(this.getPrimitiveLongUtil()).getCurrentTotalDigits(); if (JThrowable.pending !== null) return; this.currentTotalDigits = jt; }; if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.paint(graphics); if (JThrowable.pending !== null) return;
        this.rtsLayerCompositePaintableLateInit!.paint(graphics); if (JThrowable.pending !== null) return;
        graphics!.drawChars(this.percentCompleteArray, 0, this.currentTotalDigits, this.imageX + this.percentCompleteX, this.costY, 0); if (JThrowable.pending !== null) return;
        graphics!.drawString(this.PERCENT, this.percentCompleteX2, this.costY, 0); if (JThrowable.pending !== null) return;
        jnp(this.getAnimationInterface()).paintXY(graphics, this.imageX, this.y); if (JThrowable.pending !== null) return;
    }
    

    setRtsLayer(rtsLayer: RTSLayer | null): void {
        if (JThrowable.pending !== null) return;
        this.rtsLayer = rtsLayer;
    }
    

    getRtsLayer(): CollidableDestroyableDamageableLayer | null {
        return this.rtsLayer;
    }
}

