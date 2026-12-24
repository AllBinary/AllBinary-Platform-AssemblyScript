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
// import org.allbinary.AndroidUtil
// import org.allbinary.J2MEUtil
// import org.allbinary.graphics.Anchor
// import org.allbinary.graphics.opengles.OpenGLFeatureUtil
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil

@global export class DrawVerticalStringUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.draw.DrawVerticalStringUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DrawVerticalStringUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); DrawVerticalStringUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DrawVerticalStringUtil.jclinitDone = true;
        DrawVerticalStringUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DrawVerticalStringUtil | null = null;
    static get instance(): DrawVerticalStringUtil | null {
        DrawVerticalStringUtil.jclinit();
        return DrawVerticalStringUtil.jv_instance;
    }
    static set instance(value: DrawVerticalStringUtil | null) {
        DrawVerticalStringUtil.jclinit();
        DrawVerticalStringUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        DrawVerticalStringUtil.jv_instance = new DrawVerticalStringUtil().jinit_DrawVerticalStringUtil_0();
    }
    EMPTY_STRING: string | null = null;
    anchor: i32 = 0;
    charHeight: i32 = 0;
    offsetY: i32 = 0;
    offsetXArray: StaticArray<i32> | null = null;

    jfields_DrawVerticalStringUtil(): void {
    this.EMPTY_STRING = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.anchor = Anchor.TOP_LEFT;
    this.charHeight = 0;
    this.offsetY = 0;
    this.offsetXArray = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY;
    }

    jinit_DrawVerticalStringUtil_0(): DrawVerticalStringUtil {
        super.jinit_JObject_0();
        this.jfields_DrawVerticalStringUtil();
        return this;
    }
    

    static getInstance(): DrawVerticalStringUtil | null {
        return DrawVerticalStringUtil.instance;
    }
    

    updateMeasurement(graphics: Graphics | null, string: string | null): void {
        if (JThrowable.pending !== null) return;
        let openGLFeatureUtil: OpenGLFeatureUtil | null = OpenGLFeatureUtil.getInstance(); if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = font!.getHeight(); if (JThrowable.pending !== null) return; this.charHeight = jt; }; if (JThrowable.pending !== null) return;
        this.offsetY = 0;
        if (J2MEUtil.isHTML()) { if (JThrowable.pending !== null) return;
            this.charHeight += 1;
        } else { if (JThrowable.pending !== null) return; if (openGLFeatureUtil!.isAnyThreed()) { if (JThrowable.pending !== null) return;
            this.charHeight += 2;
            if (AndroidUtil.isAndroid()) { if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                this.offsetY = 2 + (this.charHeight * 2 / 3); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } } if (JThrowable.pending !== null) return;
        let size: i32 = JString.length0(string); if (JThrowable.pending !== null) return;
        let aChar: u16 = 0;
        let offsetXArray: StaticArray<i32> | null = new StaticArray<i32>(size);
        for (let index: i32 = size - 1; index >= 0; index--) {
            { const jt = JString.charAt1(string, index); if (JThrowable.pending !== null) return; aChar = jt; }; if (JThrowable.pending !== null) return;
            if (openGLFeatureUtil!.isAnyThreed()) { if (JThrowable.pending !== null) return;
                JArrays.put(offsetXArray, index, font!.charWidth(aChar) / 2); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.offsetXArray = offsetXArray;
    }
    

    paintVerticle(graphics: Graphics | null, string: string | null, x: i32, y: i32, anchor: i32): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = JString.length0(string); if (JThrowable.pending !== null) return;
        let aChar: u16 = 0;
        for (let index: i32 = size - 1; index >= 0; index--) {
            { const jt = JString.charAt1(string, index); if (JThrowable.pending !== null) return; aChar = jt; }; if (JThrowable.pending !== null) return;
            graphics!.drawChar(aChar, x + JArrays.get(this.offsetXArray, index), y + (this.charHeight * index) + this.offsetY, anchor); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    drawCenterString(graphics: Graphics | null, string: string | null, offset: i32, length: i32, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        let width: i32 = (jnp<Font | null>(graphics!.getFont()).substringWidth(string, offset, length) >> 1); if (JThrowable.pending !== null) return;
        do {
            jnn(graphics).drawSubstring(string, offset, length, x - width, y, this.anchor); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            PreLogUtil.put(JObject.jtoString(jnp(jnp(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append("Exception: stringLength: ")).appendint(JString.length0(string))).append(" offset: ")).appendint(offset)).append(" currentLength: ")).appendint(length)), this, "drawCenterString"); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    drawCenterStrings(graphics: Graphics | null, stringArray: StaticArray<string | null> | null, maxWidth: i32, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        let extraLines: i32 = 0;
        for (let index: i32 = 0; index < stringArray!.length; index++) {
            let string: string | null = JArrays.get(stringArray, index); if (JThrowable.pending !== null) return;
            if (string != this.EMPTY_STRING) {
                let width: i32 = jnp<Font | null>(graphics!.getFont()).stringWidth(string); if (JThrowable.pending !== null) return;
                let minTotalLines: i32 = 1;
                if (width > maxWidth) {
                    { const jt = (jidiv(<i32>(width), <i32>(maxWidth))) + 1; if (JThrowable.pending !== null) return; minTotalLines = jt; }; if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
                let linePortion: i32 = jidiv(<i32>(JString.length0(string)), <i32>(minTotalLines)); if (JThrowable.pending !== null) return;
                let offset: i32 = 0;
                let currentLength: i32 = linePortion;
                let size: i32 = JString.length0(string); if (JThrowable.pending !== null) return;
                while (offset < size) {
                    if (offset + currentLength > size) {
                        currentLength = size - offset;
                    }
                    if (offset + currentLength != size) {
                        while ((currentLength > 0 && JString.charAt1(jsnp(JArrays.get(stringArray, index)), offset + currentLength) != (<u16>0x20)) && JThrowable.pending === null) {
                            currentLength--;
                        } if (JThrowable.pending !== null) return;
                        if (currentLength <= 4) {
                            currentLength = linePortion;
                        }
                    } if (JThrowable.pending !== null) return;
                    this.drawCenterString(graphics, string, offset, currentLength, x, y + ((index + extraLines++) * this.charHeight)); if (JThrowable.pending !== null) return;
                    offset = offset + currentLength;
                    currentLength = linePortion;
                } if (JThrowable.pending !== null) return;
                extraLines--;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

