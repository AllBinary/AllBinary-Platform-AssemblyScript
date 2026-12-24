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
// package org.allbinary.game.layer.waypoint.event
// import org.allbinary.game.layer.RTSLayerEvent
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class WaypointEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.event.WaypointEventHandler";
    }
    

    jinit_WaypointEventHandler_0(): WaypointEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let waypointEventListenerInterface: WaypointEventListenerInterface | null = (changetype<WaypointEventListenerInterface | null>(eventListenerInterface));
        waypointEventListenerInterface!.onWaypointEvent(changetype<RTSLayerEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

