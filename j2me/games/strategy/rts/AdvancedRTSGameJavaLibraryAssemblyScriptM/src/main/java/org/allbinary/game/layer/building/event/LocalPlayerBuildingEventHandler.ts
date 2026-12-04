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
// package org.allbinary.game.layer.building.event
// import org.allbinary.game.layer.RTSLayerEvent
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class LocalPlayerBuildingEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.layer.building.event.LocalPlayerBuildingEventHandler";
    }
    @lazy static jv_eventHandler: LocalPlayerBuildingEventHandler | null = null;
    @lazy static js_eventHandler: bool = false;
    static get eventHandler(): LocalPlayerBuildingEventHandler | null {
        if (!LocalPlayerBuildingEventHandler.js_eventHandler) {
            LocalPlayerBuildingEventHandler.js_eventHandler = true;
            LocalPlayerBuildingEventHandler.jv_eventHandler = new LocalPlayerBuildingEventHandler().jinit_LocalPlayerBuildingEventHandler_0();
        }
        return LocalPlayerBuildingEventHandler.jv_eventHandler;
    }
    static set eventHandler(value: LocalPlayerBuildingEventHandler | null) {
        LocalPlayerBuildingEventHandler.js_eventHandler = true;
        LocalPlayerBuildingEventHandler.jv_eventHandler = value;
    }
    

    jinit_LocalPlayerBuildingEventHandler_0(): LocalPlayerBuildingEventHandler {
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): LocalPlayerBuildingEventHandler | null {
        return LocalPlayerBuildingEventHandler.eventHandler;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        let buildingEventListenerInterface: BuildingEventListenerInterface | null = (changetype<BuildingEventListenerInterface | null>(eventListenerInterface));
        buildingEventListenerInterface!.onBuildingEvent(changetype<RTSLayerEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

