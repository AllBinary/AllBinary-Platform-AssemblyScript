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

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LocalPlayerBuildingEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); LocalPlayerBuildingEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LocalPlayerBuildingEventHandler.jclinitDone = true;
        LocalPlayerBuildingEventHandler.jclinit_eventHandler(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_eventHandler: LocalPlayerBuildingEventHandler | null = null;
    static get eventHandler(): LocalPlayerBuildingEventHandler | null {
        LocalPlayerBuildingEventHandler.jclinit();
        return LocalPlayerBuildingEventHandler.jv_eventHandler;
    }
    static set eventHandler(value: LocalPlayerBuildingEventHandler | null) {
        LocalPlayerBuildingEventHandler.jclinit();
        LocalPlayerBuildingEventHandler.jv_eventHandler = value;
    }
    static jclinit_eventHandler(): void {
        LocalPlayerBuildingEventHandler.jv_eventHandler = new LocalPlayerBuildingEventHandler().jinit_LocalPlayerBuildingEventHandler_0();
    }
    

    jinit_LocalPlayerBuildingEventHandler_0(): LocalPlayerBuildingEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): LocalPlayerBuildingEventHandler | null {
        return LocalPlayerBuildingEventHandler.eventHandler;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let buildingEventListenerInterface: BuildingEventListenerInterface | null = (changetype<BuildingEventListenerInterface | null>(eventListenerInterface));
        buildingEventListenerInterface!.onBuildingEvent(changetype<RTSLayerEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

