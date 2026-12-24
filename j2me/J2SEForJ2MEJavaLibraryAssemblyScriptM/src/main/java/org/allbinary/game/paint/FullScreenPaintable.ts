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
// package org.allbinary.game.paint
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import org.allbinary.graphics.Anchor
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.graphics.font.UpdateMyFontInterface
// import org.allbinary.graphics.font.UpdateMyFontProcessor
// import org.allbinary.graphics.paint.Paintable

// J2SE Swing
@global export class FullScreenPaintable extends Paintable implements UpdateMyFontInterface {

    jclassName(): string {
        return "org.allbinary.game.paint.FullScreenPaintable";
    }
    displayInfo: DisplayInfoSingleton | null = null;
    myFontProcessor: MyFontProcessor | null = null;
    FULLSCREEN_TEXT: string | null = null;
    anchor: i32 = 0;
    Y: i32 = 0;
    beginWidth: i32 = 0;

    jfields_FullScreenPaintable(): void {
    this.displayInfo = DisplayInfoSingleton.getInstance();
    this.myFontProcessor = new UpdateMyFontProcessor().jinit_UpdateMyFontProcessor_1(this);
    this.FULLSCREEN_TEXT = "F11 - Toggle Fullscreen";
    this.anchor = Anchor.TOP_LEFT;
    this.Y = 0;
    this.beginWidth = 0;
    }
    

    static getInstance(): FullScreenPaintable | null {
        if (JThrowable.pending !== null) return null;
        return new FullScreenPaintable().jinit_FullScreenPaintable_0();
    }
    

    jinit_FullScreenPaintable_0(): FullScreenPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_Paintable_0();
        this.jfields_FullScreenPaintable();
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = 4 * font!.getHeight(); if (JThrowable.pending !== null) return; this.Y = jt; }; if (JThrowable.pending !== null) return;
        { const jt = (font!.stringWidth(this.FULLSCREEN_TEXT) >> 1); if (JThrowable.pending !== null) return; this.beginWidth = jt; }; if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.getInstance(); if (JThrowable.pending !== null) return; this.myFontProcessor = jt; }; if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.myFontProcessor!.process(graphics); if (JThrowable.pending !== null) return;
        let halfWidth: i32 = this.displayInfo!.getLastHalfWidth(); if (JThrowable.pending !== null) return;
        let height: i32 = this.displayInfo!.getLastHeight(); if (JThrowable.pending !== null) return;
        graphics!.drawString(this.FULLSCREEN_TEXT, halfWidth - this.beginWidth, height - this.Y, this.anchor); if (JThrowable.pending !== null) return;
    }
}

