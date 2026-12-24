/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.graphics.displayable.event
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class LastDisplayChangeEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.graphics.displayable.event.LastDisplayChangeEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LastDisplayChangeEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); LastDisplayChangeEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LastDisplayChangeEventHandler.jclinitDone = true;
        LastDisplayChangeEventHandler.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: LastDisplayChangeEventHandler | null = null;
    static get SINGLETON(): LastDisplayChangeEventHandler | null {
        LastDisplayChangeEventHandler.jclinit();
        return LastDisplayChangeEventHandler.jv_SINGLETON;
    }
    static set SINGLETON(value: LastDisplayChangeEventHandler | null) {
        LastDisplayChangeEventHandler.jclinit();
        LastDisplayChangeEventHandler.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        LastDisplayChangeEventHandler.jv_SINGLETON = new LastDisplayChangeEventHandler().jinit_LastDisplayChangeEventHandler_0();
    }
    

    static getInstance(): LastDisplayChangeEventHandler | null {
        return LastDisplayChangeEventHandler.SINGLETON;
    }
    

    jinit_LastDisplayChangeEventHandler_0(): LastDisplayChangeEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let displayChangeEventListener: DisplayChangeEventListener | null = (changetype<DisplayChangeEventListener | null>(eventListenerInterface));
        displayChangeEventListener!.onDisplayChangeEvent(changetype<DisplayChangeEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

