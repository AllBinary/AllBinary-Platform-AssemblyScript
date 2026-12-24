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
// package org.allbinary.game.input
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.logic.util.event.handler.BasicEventHandler
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class CompleteMotionGestureInputEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.input.CompleteMotionGestureInputEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CompleteMotionGestureInputEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); CompleteMotionGestureInputEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CompleteMotionGestureInputEventHandler.jclinitDone = true;
        CompleteMotionGestureInputEventHandler.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: CompleteMotionGestureInputEventHandler | null = null;
    static get SINGLETON(): CompleteMotionGestureInputEventHandler | null {
        CompleteMotionGestureInputEventHandler.jclinit();
        return CompleteMotionGestureInputEventHandler.jv_SINGLETON;
    }
    static set SINGLETON(value: CompleteMotionGestureInputEventHandler | null) {
        CompleteMotionGestureInputEventHandler.jclinit();
        CompleteMotionGestureInputEventHandler.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        CompleteMotionGestureInputEventHandler.jv_SINGLETON = new CompleteMotionGestureInputEventHandler().jinit_CompleteMotionGestureInputEventHandler_0();
    }
    list: BasicArrayList | null = null;

    jfields_CompleteMotionGestureInputEventHandler(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    

    static getInstance(): CompleteMotionGestureInputEventHandler | null {
        return CompleteMotionGestureInputEventHandler.SINGLETON;
    }
    

    jinit_CompleteMotionGestureInputEventHandler_0(): CompleteMotionGestureInputEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        this.jfields_CompleteMotionGestureInputEventHandler();
        return this;
    }
    

    addListener(completeMotionGestureInputEventListener: CompleteMotionGestureInputEventListener | null): void {
        if (JThrowable.pending !== null) return;
        if (!this.list!.contains(completeMotionGestureInputEventListener)) { if (JThrowable.pending !== null) return;
            this.list!.add(completeMotionGestureInputEventListener); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    removeAllListeners(): void {
        if (JThrowable.pending !== null) return;
        this.list!.clear(); if (JThrowable.pending !== null) return;
        super.removeAllListeners(); if (JThrowable.pending !== null) return;
    }
    

    removeListener(eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.list!.remove(eventListenerInterface); if (JThrowable.pending !== null) return;
        super.removeListener(eventListenerInterface); if (JThrowable.pending !== null) return;
    }
    

    fireEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = this.list!.size(); (--index >= 0) && JThrowable.pending === null; ) {
            do {
                let completeMotionGestureInputEventListener: CompleteMotionGestureInputEventListener | null = changetype<CompleteMotionGestureInputEventListener | null>(JArrays.getn(jnn(this.list).objectArray, index)); if (JThrowable.pending !== null) break;
                jnn(completeMotionGestureInputEventListener).onCompleteMotionGestureInputEvent(changetype<CompleteMotionGestureInputEvent | null>(eventObject)); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, jnp<EventStrings | null>(EventStrings.getInstance()).FIRE_EVENT, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        super.fireEvent(eventObject); if (JThrowable.pending !== null) return;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let completeMotionGestureInputEventListenerInterface: CompleteMotionGestureInputEventListenerInterface | null = changetype<CompleteMotionGestureInputEventListenerInterface | null>(eventListenerInterface);
        completeMotionGestureInputEventListenerInterface!.onCompleteMotionGestureInputEvent(changetype<CompleteMotionGestureInputEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

