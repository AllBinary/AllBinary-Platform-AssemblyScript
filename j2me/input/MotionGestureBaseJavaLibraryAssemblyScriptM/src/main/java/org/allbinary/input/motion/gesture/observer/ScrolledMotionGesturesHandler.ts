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

@global export class ScrolledMotionGesturesHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.input.motion.gesture.observer.ScrolledMotionGesturesHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ScrolledMotionGesturesHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); ScrolledMotionGesturesHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ScrolledMotionGesturesHandler.jclinitDone = true;
        ScrolledMotionGesturesHandler.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: ScrolledMotionGesturesHandler | null = null;
    static get SINGLETON(): ScrolledMotionGesturesHandler | null {
        ScrolledMotionGesturesHandler.jclinit();
        return ScrolledMotionGesturesHandler.jv_SINGLETON;
    }
    static set SINGLETON(value: ScrolledMotionGesturesHandler | null) {
        ScrolledMotionGesturesHandler.jclinit();
        ScrolledMotionGesturesHandler.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        ScrolledMotionGesturesHandler.jv_SINGLETON = new ScrolledMotionGesturesHandler().jinit_ScrolledMotionGesturesHandler_0();
    }
    

    static getInstance(): ScrolledMotionGesturesHandler | null {
        return ScrolledMotionGesturesHandler.SINGLETON;
    }
    

    jinit_ScrolledMotionGesturesHandler_0(): ScrolledMotionGesturesHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let baseMotionGestureEventListener: BaseMotionGestureEventListener | null = changetype<BaseMotionGestureEventListener | null>(eventListenerInterface);
        baseMotionGestureEventListener!.onScrolledMotionGestureEvent(changetype<MotionGestureEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

