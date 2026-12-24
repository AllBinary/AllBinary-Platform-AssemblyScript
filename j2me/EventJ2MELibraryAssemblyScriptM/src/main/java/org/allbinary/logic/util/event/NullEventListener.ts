/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.logic.util.event

@global export class NullEventListener extends JObject implements EventListenerInterface {

    jclassName(): string {
        return "org.allbinary.logic.util.event.NullEventListener";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullEventListener.jclinitDone) return;
        const jsaved = JThrowable.take(); NullEventListener.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullEventListener.jclinitDone = true;
        NullEventListener.jclinit_NULL_EVENT_LISTENER(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_EVENT_LISTENER: NullEventListener | null = null;
    static get NULL_EVENT_LISTENER(): NullEventListener | null {
        NullEventListener.jclinit();
        return NullEventListener.jv_NULL_EVENT_LISTENER;
    }
    static set NULL_EVENT_LISTENER(value: NullEventListener | null) {
        NullEventListener.jclinit();
        NullEventListener.jv_NULL_EVENT_LISTENER = value;
    }
    static jclinit_NULL_EVENT_LISTENER(): void {
        NullEventListener.jv_NULL_EVENT_LISTENER = new NullEventListener().jinit_NullEventListener_0();
    }

    jinit_NullEventListener_0(): NullEventListener {
        super.jinit_JObject_0();
        return this;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
    }
}

