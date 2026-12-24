// Generated Code Do Not Modify
// package org.allbinary.graphics.font
// import javax.microedition.lcdui.Font
// import org.allbinary.logic.string.StringMaker

//OpenGLNoneOther2JavaLibrary
@global export class FontDebugBase extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.font.FontDebugBase";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FontDebugBase.jclinitDone) return;
        const jsaved = JThrowable.take(); FontDebugBase.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FontDebugBase.jclinitDone = true;
        FontDebugBase.jclinit_instanceBase(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceBase: FontDebugBase | null = null;
    static get instanceBase(): FontDebugBase | null {
        FontDebugBase.jclinit();
        return FontDebugBase.jv_instanceBase;
    }
    static set instanceBase(value: FontDebugBase | null) {
        FontDebugBase.jclinit();
        FontDebugBase.jv_instanceBase = value;
    }
    static jclinit_instanceBase(): void {
        FontDebugBase.jv_instanceBase = new FontDebugBase().jinit_FontDebugBase_0();
    }
    SET_FONT: string | null = null;

    jfields_FontDebugBase(): void {
    this.SET_FONT = "setFont";
    }

    jinit_FontDebugBase_0(): FontDebugBase {
        super.jinit_JObject_0();
        this.jfields_FontDebugBase();
        return this;
    }
    

    static getInstance(): FontDebugBase | null {
        return FontDebugBase.instanceBase;
    }
    

    debugMetrics(currentFont: Font | null, convertedTextSize: f32, displayMetrics: Object | null, stringBuffer: StringMaker | null): void {
    }
    

    debugDpi(densityDpi: i32, stringBuffer: StringMaker | null): void {
    }
    

    debugDimension(currentFont: Font | null, convertedTextSize: f32, longestDimensionTotalPixels: i32, stringBuffer: StringMaker | null): void {
    }
}

