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
// package org.allbinary.game.input.mapping.event
// import org.allbinary.logic.util.event.AllBinaryEventObject

@global export class NullInputMappingEventListener extends JObject implements InputMappingEventListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.input.mapping.event.NullInputMappingEventListener";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullInputMappingEventListener.jclinitDone) return;
        const jsaved = JThrowable.take(); NullInputMappingEventListener.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullInputMappingEventListener.jclinitDone = true;
        NullInputMappingEventListener.jclinit_NULL_INPUT_MAPPING_EVENT_LISTENER(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_INPUT_MAPPING_EVENT_LISTENER: NullInputMappingEventListener | null = null;
    static get NULL_INPUT_MAPPING_EVENT_LISTENER(): NullInputMappingEventListener | null {
        NullInputMappingEventListener.jclinit();
        return NullInputMappingEventListener.jv_NULL_INPUT_MAPPING_EVENT_LISTENER;
    }
    static set NULL_INPUT_MAPPING_EVENT_LISTENER(value: NullInputMappingEventListener | null) {
        NullInputMappingEventListener.jclinit();
        NullInputMappingEventListener.jv_NULL_INPUT_MAPPING_EVENT_LISTENER = value;
    }
    static jclinit_NULL_INPUT_MAPPING_EVENT_LISTENER(): void {
        NullInputMappingEventListener.jv_NULL_INPUT_MAPPING_EVENT_LISTENER = new NullInputMappingEventListener().jinit_NullInputMappingEventListener_0();
    }

    jinit_NullInputMappingEventListener_0(): NullInputMappingEventListener {
        super.jinit_JObject_0();
        return this;
    }
    

    onInputMappingEvent(inputMappingEvent: InputMappingEvent | null): void {
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
    }
}

