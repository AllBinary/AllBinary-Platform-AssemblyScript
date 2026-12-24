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
// package org.allbinary.animation
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class AnimationEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.animation.AnimationEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AnimationEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); AnimationEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AnimationEventHandler.jclinitDone = true;
        AnimationEventHandler.jclinit_eventHandler(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_eventHandler: AnimationEventHandler | null = null;
    static get eventHandler(): AnimationEventHandler | null {
        AnimationEventHandler.jclinit();
        return AnimationEventHandler.jv_eventHandler;
    }
    static set eventHandler(value: AnimationEventHandler | null) {
        AnimationEventHandler.jclinit();
        AnimationEventHandler.jv_eventHandler = value;
    }
    static jclinit_eventHandler(): void {
        AnimationEventHandler.jv_eventHandler = new AnimationEventHandler().jinit_AnimationEventHandler_0();
    }
    

    jinit_AnimationEventHandler_0(): AnimationEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): AnimationEventHandler | null {
        return AnimationEventHandler.eventHandler;
    }
}

