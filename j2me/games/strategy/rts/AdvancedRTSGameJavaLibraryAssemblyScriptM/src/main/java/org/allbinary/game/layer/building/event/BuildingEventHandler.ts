/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer.building.event
// import org.allbinary.game.layer.RTSLayerEvent
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventListenerInterface
// import org.allbinary.logic.util.event.handler.BasicEventHandler

@global export class BuildingEventHandler extends BasicEventHandler {

    jclassName(): string {
        return "org.allbinary.game.layer.building.event.BuildingEventHandler";
    }
    @lazy static jv_eventHandler: BuildingEventHandler | null = null;
    @lazy static js_eventHandler: bool = false;
    static get eventHandler(): BuildingEventHandler | null {
        if (!BuildingEventHandler.js_eventHandler) {
            BuildingEventHandler.js_eventHandler = true;
            BuildingEventHandler.jv_eventHandler = new BuildingEventHandler().jinit_BuildingEventHandler_0();
        }
        return BuildingEventHandler.jv_eventHandler;
    }
    static set eventHandler(value: BuildingEventHandler | null) {
        BuildingEventHandler.js_eventHandler = true;
        BuildingEventHandler.jv_eventHandler = value;
    }
    

    jinit_BuildingEventHandler_0(): BuildingEventHandler {
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): BuildingEventHandler | null {
        return BuildingEventHandler.eventHandler;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        let buildingEventListenerInterface: BuildingEventListenerInterface | null = (changetype<BuildingEventListenerInterface | null>(eventListenerInterface));
        buildingEventListenerInterface!.onBuildingEvent(changetype<RTSLayerEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

