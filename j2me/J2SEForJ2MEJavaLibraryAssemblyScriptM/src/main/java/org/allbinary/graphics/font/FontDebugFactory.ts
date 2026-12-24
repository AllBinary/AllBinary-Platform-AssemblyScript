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
// package org.allbinary.graphics.font
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics

@global export class FontDebugFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.font.FontDebugFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FontDebugFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); FontDebugFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FontDebugFactory.jclinitDone = true;
        FontDebugFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: FontDebugFactory | null = null;
    static get instance(): FontDebugFactory | null {
        FontDebugFactory.jclinit();
        return FontDebugFactory.jv_instance;
    }
    static set instance(value: FontDebugFactory | null) {
        FontDebugFactory.jclinit();
        FontDebugFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        FontDebugFactory.jv_instance = new FontDebugFactory().jinit_FontDebugFactory_0();
    }

    jinit_FontDebugFactory_0(): FontDebugFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): FontDebugFactory | null {
        return FontDebugFactory.instance;
    }
    

    setFont(font: Font | null, graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        graphics!.setFont(font); if (JThrowable.pending !== null) return;
    }
}

