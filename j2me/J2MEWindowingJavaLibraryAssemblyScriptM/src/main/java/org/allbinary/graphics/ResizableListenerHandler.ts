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
// package org.allbinary.graphics

@global export class ResizableListenerHandler extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.ResizableListenerHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ResizableListenerHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); ResizableListenerHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ResizableListenerHandler.jclinitDone = true;
        ResizableListenerHandler.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ResizableListenerHandler | null = null;
    static get instance(): ResizableListenerHandler | null {
        ResizableListenerHandler.jclinit();
        return ResizableListenerHandler.jv_instance;
    }
    static set instance(value: ResizableListenerHandler | null) {
        ResizableListenerHandler.jclinit();
        ResizableListenerHandler.jv_instance = value;
    }
    static jclinit_instance(): void {
        ResizableListenerHandler.jv_instance = new ResizableListenerHandler().jinit_ResizableListenerHandler_0();
    }

    jinit_ResizableListenerHandler_0(): ResizableListenerHandler {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ResizableListenerHandler | null {
        return ResizableListenerHandler.instance;
    }
    

    setListener(resizableListenerInterface: ResizableListenerInterface | null): void {
    }
    

    fire(isFullScreen: bool): void {
    }
    

    fireEvent(value: bool): void {
    }
}

