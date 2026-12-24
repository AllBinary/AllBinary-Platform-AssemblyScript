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
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.AndroidUtil
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.game.part.weapon.BasicWeaponPart
// import org.allbinary.graphics.font.UpdateMyFontInterface

@global export class RTSLayerHudPaintable extends SelectionHudPaintable implements UpdateMyFontInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.RTSLayerHudPaintable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RTSLayerHudPaintable.jclinitDone) return;
        const jsaved = JThrowable.take(); RTSLayerHudPaintable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RTSLayerHudPaintable.jclinitDone = true;
        RTSLayerHudPaintable.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: RTSLayerHudPaintable | null = null;
    static get instance(): RTSLayerHudPaintable | null {
        RTSLayerHudPaintable.jclinit();
        return RTSLayerHudPaintable.jv_instance;
    }
    static set instance(value: RTSLayerHudPaintable | null) {
        RTSLayerHudPaintable.jclinit();
        RTSLayerHudPaintable.jv_instance = value;
    }
    static jclinit_instance(): void {
        RTSLayerHudPaintable.jv_instance = new RTSLayerHudPaintable().jinit_RTSLayerHudPaintable_0();
    }
    weaponProperties: StaticArray<string | null> | null = null;
    rtsLayer: CollidableDestroyableDamageableLayer | null = null;
    costY: i32 = 0;
    costY1: i32 = 0;
    fontHeight: i32 = 0;

    jfields_RTSLayerHudPaintable(): void {
    this.weaponProperties = jnp<StringUtil | null>(StringUtil.getInstance()).getArrayInstance();
    this.rtsLayer = CollidableDestroyableDamageableLayer.getNullInstance();
    this.costY = 0;
    this.costY1 = 0;
    this.fontHeight = 0;
    }
    

    static getInstance(): RTSLayerHudPaintable | null {
        return RTSLayerHudPaintable.instance;
    }
    

    jinit_RTSLayerHudPaintable_0(): RTSLayerHudPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_SelectionHudPaintable_0();
        this.jfields_RTSLayerHudPaintable();
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.updateMeasurement(graphics); if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = font!.getHeight(); if (JThrowable.pending !== null) return; this.fontHeight = jt; }; if (JThrowable.pending !== null) return;
        this.costY1 = (this.y + ((this.weaponProperties!.length + 1) * this.fontHeight));
        if (!AndroidUtil.isAndroid()) { if (JThrowable.pending !== null) return;
            this.costY = this.costY1;
        } else { if (JThrowable.pending !== null) return;
            this.costY = (this.y + ((this.weaponProperties!.length + 2) * this.fontHeight));
        } if (JThrowable.pending !== null) return;
    }
    

    updateSelectionInfo(): void {
        if (JThrowable.pending !== null) return;
        this.setName(jnp(this.getRtsLayer()).getName()); if (JThrowable.pending !== null) return;
        let partInterface: BasicWeaponPart | null = changetype<BasicWeaponPart | null>(JArrays.get(jnp(this.getRtsLayer()).getPartInterfaceArray(), 0)); if (JThrowable.pending !== null) return;
        { const jt = jnp<WeaponProperties | null>(partInterface!.getWeaponProperties()).toStringArray(); if (JThrowable.pending !== null) return; this.weaponProperties = jt; }; if (JThrowable.pending !== null) return;
        this.myFontProcessor = this.updateMyFontProcessor;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.paint(graphics); if (JThrowable.pending !== null) return;
        let size: i32 = this.weaponProperties!.length;
        for (let index: i32 = 0; index < size; index++) {
            graphics!.drawString(JArrays.get(this.weaponProperties, index), this.textX, this.y + ((index + 1) * this.fontHeight), 0); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setRtsLayer(rtsLayer: RTSLayer | null): void {
        if (JThrowable.pending !== null) return;
        this.rtsLayer = rtsLayer;
    }
    

    getRtsLayer(): CollidableDestroyableDamageableLayer | null {
        return this.rtsLayer;
    }
}

