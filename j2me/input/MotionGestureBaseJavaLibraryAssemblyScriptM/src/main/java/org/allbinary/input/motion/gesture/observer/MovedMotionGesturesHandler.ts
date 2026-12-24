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
// package org.allbinary.input.motion.gesture.observer
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class MovedMotionGesturesHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.input.motion.gesture.observer.MovedMotionGesturesHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (MovedMotionGesturesHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); MovedMotionGesturesHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        MovedMotionGesturesHandler.jclinitDone = true;
        MovedMotionGesturesHandler.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: MovedMotionGesturesHandler | null = null;
    static get SINGLETON(): MovedMotionGesturesHandler | null {
        MovedMotionGesturesHandler.jclinit();
        return MovedMotionGesturesHandler.jv_SINGLETON;
    }
    static set SINGLETON(value: MovedMotionGesturesHandler | null) {
        MovedMotionGesturesHandler.jclinit();
        MovedMotionGesturesHandler.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        MovedMotionGesturesHandler.jv_SINGLETON = new MovedMotionGesturesHandler().jinit_MovedMotionGesturesHandler_0();
    }
    

    static getInstance(): MovedMotionGesturesHandler | null {
        return MovedMotionGesturesHandler.SINGLETON;
    }
    

    jinit_MovedMotionGesturesHandler_0(): MovedMotionGesturesHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let baseMotionGestureEventListener: BaseMotionGestureEventListener | null = changetype<BaseMotionGestureEventListener | null>(eventListenerInterface);
        baseMotionGestureEventListener!.onMotionGestureEvent(changetype<MotionGestureEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

