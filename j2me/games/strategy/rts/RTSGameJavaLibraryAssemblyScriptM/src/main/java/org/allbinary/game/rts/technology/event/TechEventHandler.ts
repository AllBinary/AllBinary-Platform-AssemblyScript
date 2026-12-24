/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2002 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot  
 */
// Generated Code Do Not Modify
// package org.allbinary.game.rts.technology.event
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class TechEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.rts.technology.event.TechEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TechEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); TechEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TechEventHandler.jclinitDone = true;
        TechEventHandler.jclinit_eventHandler(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_eventHandler: TechEventHandler | null = null;
    static get eventHandler(): TechEventHandler | null {
        TechEventHandler.jclinit();
        return TechEventHandler.jv_eventHandler;
    }
    static set eventHandler(value: TechEventHandler | null) {
        TechEventHandler.jclinit();
        TechEventHandler.jv_eventHandler = value;
    }
    static jclinit_eventHandler(): void {
        TechEventHandler.jv_eventHandler = new TechEventHandler().jinit_TechEventHandler_0();
    }
    

    jinit_TechEventHandler_0(): TechEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): TechEventHandler | null {
        return TechEventHandler.eventHandler;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let techEventListenerInterface: TechEventListenerInterface | null = (changetype<TechEventListenerInterface | null>(eventListenerInterface));
        techEventListenerInterface!.onTechEvent(eventObject); if (JThrowable.pending !== null) return;
    }
}

