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
// package org.allbinary.input.event
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class VirtualKeyboardEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.input.event.VirtualKeyboardEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (VirtualKeyboardEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); VirtualKeyboardEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        VirtualKeyboardEventHandler.jclinitDone = true;
        VirtualKeyboardEventHandler.jclinit_gameKeyEventHandler(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_gameKeyEventHandler: VirtualKeyboardEventHandler | null = null;
    static get gameKeyEventHandler(): VirtualKeyboardEventHandler | null {
        VirtualKeyboardEventHandler.jclinit();
        return VirtualKeyboardEventHandler.jv_gameKeyEventHandler;
    }
    static set gameKeyEventHandler(value: VirtualKeyboardEventHandler | null) {
        VirtualKeyboardEventHandler.jclinit();
        VirtualKeyboardEventHandler.jv_gameKeyEventHandler = value;
    }
    static jclinit_gameKeyEventHandler(): void {
        VirtualKeyboardEventHandler.jv_gameKeyEventHandler = new VirtualKeyboardEventHandler().jinit_VirtualKeyboardEventHandler_0();
    }
    SHOW_EVENT: VirtualKeyboardEvent | null = null;
    HIDE_EVENT: VirtualKeyboardEvent | null = null;

    jfields_VirtualKeyboardEventHandler(): void {
    this.SHOW_EVENT = new VirtualKeyboardEvent().jinit_VirtualKeyboardEvent_1(jnp<BooleanFactory | null>(BooleanFactory.getInstance()).TRUE);
    this.HIDE_EVENT = new VirtualKeyboardEvent().jinit_VirtualKeyboardEvent_1(jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE);
    }
    

    jinit_VirtualKeyboardEventHandler_0(): VirtualKeyboardEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        this.jfields_VirtualKeyboardEventHandler();
        return this;
    }
    

    static getInstance(): VirtualKeyboardEventHandler | null {
        return VirtualKeyboardEventHandler.gameKeyEventHandler;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let virtualKeyboardEventListenerInterface: VirtualKeyboardEventListenerInterface | null = changetype<VirtualKeyboardEventListenerInterface | null>(eventListenerInterface);
        virtualKeyboardEventListenerInterface!.onVirtualKeyboardEvent(changetype<VirtualKeyboardEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
    

    open(): void {
        if (JThrowable.pending !== null) return;
        do {
            JThread.sleep(120); if (JThrowable.pending !== null) break;
            this.fireEvent(this.SHOW_EVENT); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "open", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    close(): void {
        if (JThrowable.pending !== null) return;
        do {
            JThread.sleep(120); if (JThrowable.pending !== null) break;
            this.fireEvent(this.HIDE_EVENT); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.CLOSE, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

