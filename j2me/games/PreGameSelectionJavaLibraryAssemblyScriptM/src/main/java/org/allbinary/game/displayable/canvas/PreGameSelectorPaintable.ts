/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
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
// package org.allbinary.game.displayable.canvas
// import javax.microedition.lcdui.Graphics
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.graphics.draw.CanvasDrawLineString
// import org.allbinary.graphics.paint.InitUpdatePaintable

@global export class PreGameSelectorPaintable extends InitUpdatePaintable {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.PreGameSelectorPaintable";
    }
    title: string | null = null;
    canvasDrawLineString: CanvasDrawLineString | null = null;
    preGameScrollSelectionForm: PreGameScrollSelectionForm | null = null;

    jfields_PreGameSelectorPaintable(): void {
    
    
    
    }
    

    jinit_PreGameSelectorPaintable_2(title: string | null, preGameScrollSelectionForm: PreGameScrollSelectionForm | null): PreGameSelectorPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_InitUpdatePaintable_0();
        this.jfields_PreGameSelectorPaintable();
        this.title = title;
        let displayInfo: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return this;
        { const jt = new CanvasDrawLineString().jinit_CanvasDrawLineString_2(displayInfo!.getLastHalfWidth(), 0); if (JThrowable.pending !== null) return this; this.canvasDrawLineString = jt; }; if (JThrowable.pending !== null) return this;
        this.preGameScrollSelectionForm = preGameScrollSelectionForm;
        return this;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        let displayInfo: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return;
        { const jt = new CanvasDrawLineString().jinit_CanvasDrawLineString_2(displayInfo!.getLastHalfWidth(), 0); if (JThrowable.pending !== null) return; this.canvasDrawLineString = jt; }; if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        graphics!.setColor(jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE!.intValue()); if (JThrowable.pending !== null) return;
        this.canvasDrawLineString!.paint(graphics, this.title, 0); if (JThrowable.pending !== null) return;
        jnp(this.getPreGameSelectionForm()).paint(graphics); if (JThrowable.pending !== null) return;
    }
    

    getPreGameSelectionForm(): PreGameScrollSelectionForm | null {
        return this.preGameScrollSelectionForm;
    }
}

