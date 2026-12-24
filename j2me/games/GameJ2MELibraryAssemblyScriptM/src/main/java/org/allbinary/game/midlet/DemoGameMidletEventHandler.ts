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
// package org.allbinary.game.midlet
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class DemoGameMidletEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.midlet.DemoGameMidletEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DemoGameMidletEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); DemoGameMidletEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DemoGameMidletEventHandler.jclinitDone = true;
        DemoGameMidletEventHandler.jclinit_gameKeyEventHandler(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_gameKeyEventHandler: DemoGameMidletEventHandler | null = null;
    static get gameKeyEventHandler(): DemoGameMidletEventHandler | null {
        DemoGameMidletEventHandler.jclinit();
        return DemoGameMidletEventHandler.jv_gameKeyEventHandler;
    }
    static set gameKeyEventHandler(value: DemoGameMidletEventHandler | null) {
        DemoGameMidletEventHandler.jclinit();
        DemoGameMidletEventHandler.jv_gameKeyEventHandler = value;
    }
    static jclinit_gameKeyEventHandler(): void {
        DemoGameMidletEventHandler.jv_gameKeyEventHandler = new DemoGameMidletEventHandler().jinit_DemoGameMidletEventHandler_0();
    }
    

    jinit_DemoGameMidletEventHandler_0(): DemoGameMidletEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): DemoGameMidletEventHandler | null {
        return DemoGameMidletEventHandler.gameKeyEventHandler;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let demoGameMidletEventListener: DemoGameMidletEventListener | null = changetype<DemoGameMidletEventListener | null>(eventListenerInterface);
        demoGameMidletEventListener!.onDemoGameMidletEvent(changetype<DemoGameMidletEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

