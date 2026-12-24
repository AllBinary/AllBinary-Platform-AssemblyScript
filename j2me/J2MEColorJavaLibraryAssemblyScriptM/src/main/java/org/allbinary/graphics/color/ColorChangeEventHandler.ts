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
// package org.allbinary.graphics.color
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class ColorChangeEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.graphics.color.ColorChangeEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ColorChangeEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); ColorChangeEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ColorChangeEventHandler.jclinitDone = true;
        ColorChangeEventHandler.jclinit_eventHandler(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_eventHandler: ColorChangeEventHandler | null = null;
    static get eventHandler(): ColorChangeEventHandler | null {
        ColorChangeEventHandler.jclinit();
        return ColorChangeEventHandler.jv_eventHandler;
    }
    static set eventHandler(value: ColorChangeEventHandler | null) {
        ColorChangeEventHandler.jclinit();
        ColorChangeEventHandler.jv_eventHandler = value;
    }
    static jclinit_eventHandler(): void {
        ColorChangeEventHandler.jv_eventHandler = new ColorChangeEventHandler().jinit_ColorChangeEventHandler_0();
    }
    

    jinit_ColorChangeEventHandler_0(): ColorChangeEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): ColorChangeEventHandler | null {
        return ColorChangeEventHandler.eventHandler;
    }
}

