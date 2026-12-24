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
// package org.allbinary.bounds.event
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class BoundsChangeEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.bounds.event.BoundsChangeEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BoundsChangeEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); BoundsChangeEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BoundsChangeEventHandler.jclinitDone = true;
        BoundsChangeEventHandler.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: BasicEventHandler | null = null;
    static get SINGLETON(): BasicEventHandler | null {
        BoundsChangeEventHandler.jclinit();
        return BoundsChangeEventHandler.jv_SINGLETON;
    }
    static set SINGLETON(value: BasicEventHandler | null) {
        BoundsChangeEventHandler.jclinit();
        BoundsChangeEventHandler.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        BoundsChangeEventHandler.jv_SINGLETON = new BoundsChangeEventHandler().jinit_BoundsChangeEventHandler_0();
    }
    

    jinit_BoundsChangeEventHandler_0(): BoundsChangeEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): BasicEventHandler | null {
        return BoundsChangeEventHandler.SINGLETON;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let boundsChangeEventListener: BoundsChangeEventListener | null = changetype<BoundsChangeEventListener | null>(eventListenerInterface);
        boundsChangeEventListener!.onBoundsChangeEvent(changetype<BoundsChangeEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

