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
// package org.allbinary.game.input.mapping.event
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class InputMappingEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.input.mapping.event.InputMappingEventHandler";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (InputMappingEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); InputMappingEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        InputMappingEventHandler.jclinitDone = true;
        InputMappingEventHandler.jclinit_gameKeyEventHandler(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_gameKeyEventHandler: InputMappingEventHandler | null = null;
    static get gameKeyEventHandler(): InputMappingEventHandler | null {
        InputMappingEventHandler.jclinit();
        return InputMappingEventHandler.jv_gameKeyEventHandler;
    }
    static set gameKeyEventHandler(value: InputMappingEventHandler | null) {
        InputMappingEventHandler.jclinit();
        InputMappingEventHandler.jv_gameKeyEventHandler = value;
    }
    static jclinit_gameKeyEventHandler(): void {
        InputMappingEventHandler.jv_gameKeyEventHandler = new InputMappingEventHandler().jinit_InputMappingEventHandler_0();
    }
    

    jinit_InputMappingEventHandler_0(): InputMappingEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): InputMappingEventHandler | null {
        return InputMappingEventHandler.gameKeyEventHandler;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let inputMappingEventListenerInterface: InputMappingEventListenerInterface | null = changetype<InputMappingEventListenerInterface | null>(eventListenerInterface);
        inputMappingEventListenerInterface!.onInputMappingEvent(changetype<InputMappingEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

