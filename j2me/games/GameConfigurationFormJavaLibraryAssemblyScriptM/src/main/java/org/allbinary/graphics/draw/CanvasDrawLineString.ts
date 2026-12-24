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
// package org.allbinary.graphics.draw
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.graphics.font.UpdateMyFontInterface
// import org.allbinary.graphics.font.UpdateMyFontProcessor

@global export class CanvasDrawLineString extends JObject implements UpdateMyFontInterface {

    jclassName(): string {
        return "org.allbinary.graphics.draw.CanvasDrawLineString";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CanvasDrawLineString.jclinitDone) return;
        const jsaved = JThrowable.take(); CanvasDrawLineString.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CanvasDrawLineString.jclinitDone = true;
        CanvasDrawLineString.jclinit_NULL_CANVAS_DRAW_LINE_STRING(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_CANVAS_DRAW_LINE_STRING: CanvasDrawLineString | null = null;
    static get NULL_CANVAS_DRAW_LINE_STRING(): CanvasDrawLineString | null {
        CanvasDrawLineString.jclinit();
        return CanvasDrawLineString.jv_NULL_CANVAS_DRAW_LINE_STRING;
    }
    static set NULL_CANVAS_DRAW_LINE_STRING(value: CanvasDrawLineString | null) {
        CanvasDrawLineString.jclinit();
        CanvasDrawLineString.jv_NULL_CANVAS_DRAW_LINE_STRING = value;
    }
    static jclinit_NULL_CANVAS_DRAW_LINE_STRING(): void {
        CanvasDrawLineString.jv_NULL_CANVAS_DRAW_LINE_STRING = new CanvasDrawLineString().jinit_CanvasDrawLineString_2(0, 0);
    }
    drawStringUtil: DrawStringUtil | null = null;
    myFontProcessor: MyFontProcessor | null = null;
    x: i32 = 0;
    y: i32 = 0;
    fontHeight: i32 = 0;

    jfields_CanvasDrawLineString(): void {
    this.drawStringUtil = DrawStringUtil.getInstance();
    this.myFontProcessor = new UpdateMyFontProcessor().jinit_UpdateMyFontProcessor_1(this);
    
    
    this.fontHeight = 0;
    }
    

    jinit_CanvasDrawLineString_2(x: i32, y: i32): CanvasDrawLineString {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_CanvasDrawLineString();
        this.x = x;
        this.y = y;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = font!.getHeight(); if (JThrowable.pending !== null) return; this.fontHeight = jt; }; if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.getInstance(); if (JThrowable.pending !== null) return; this.myFontProcessor = jt; }; if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null, string: string | null, line: i32): void {
        if (JThrowable.pending !== null) return;
        this.myFontProcessor!.process(graphics); if (JThrowable.pending !== null) return;
        this.drawStringUtil!.drawCenterString(graphics, string, 0, JString.length0(string), this.x, this.y + (line * this.fontHeight)); if (JThrowable.pending !== null) return;
    }
}

