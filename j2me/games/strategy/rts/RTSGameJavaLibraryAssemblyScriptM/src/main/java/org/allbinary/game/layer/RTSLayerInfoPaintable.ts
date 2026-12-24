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
// import javax.microedition.lcdui.Graphics
// import org.allbinary.graphics.paint.InitUpdatePaintable
// import org.allbinary.graphics.paint.NullInitUpdatePaintable

@global export class RTSLayerInfoPaintable extends InitUpdatePaintable {

    jclassName(): string {
        return "org.allbinary.game.layer.RTSLayerInfoPaintable";
    }
    initUpdatePaintable: InitUpdatePaintable | null = null;

    jfields_RTSLayerInfoPaintable(): void {
    this.initUpdatePaintable = NullInitUpdatePaintable.getInstance();
    }
    

    jinit_RTSLayerInfoPaintable_0(): RTSLayerInfoPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_InitUpdatePaintable_0();
        this.jfields_RTSLayerInfoPaintable();
        return this;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        this.initUpdatePaintable!.update(); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.initUpdatePaintable!.paint(graphics); if (JThrowable.pending !== null) return;
    }
    

    updateRTSLayerInfoInit(hudPaintable: InitUpdatePaintable | null): void {
        if (JThrowable.pending !== null) return;
        this.initUpdatePaintable = hudPaintable;
    }
    

    updateRTSLayerInfoSelection(hudPaintable: SelectionHudPaintable | null): void {
        if (JThrowable.pending !== null) return;
        hudPaintable!.updateSelectionInfo(); if (JThrowable.pending !== null) return;
        this.initUpdatePaintable = hudPaintable;
    }
}

