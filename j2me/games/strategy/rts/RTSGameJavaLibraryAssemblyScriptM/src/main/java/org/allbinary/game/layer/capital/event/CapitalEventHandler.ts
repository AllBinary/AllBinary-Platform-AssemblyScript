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
// package org.allbinary.game.layer.capital.event
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class CapitalEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.layer.capital.event.CapitalEventHandler";
    }
    

    jinit_CapitalEventHandler_0(): CapitalEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let capitalEventListenerInterface: CapitalEventListenerInterface | null = (changetype<CapitalEventListenerInterface | null>(eventListenerInterface));
        capitalEventListenerInterface!.onCapitalChangeEvent(changetype<CapitalEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

