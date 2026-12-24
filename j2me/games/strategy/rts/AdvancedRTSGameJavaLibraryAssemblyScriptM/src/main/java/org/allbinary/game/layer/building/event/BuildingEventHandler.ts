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

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BuildingEventHandler.jclinitDone) return;
        const jsaved = JThrowable.take(); BuildingEventHandler.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BuildingEventHandler.jclinitDone = true;
        BuildingEventHandler.jclinit_eventHandler(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_eventHandler: BuildingEventHandler | null = null;
    static get eventHandler(): BuildingEventHandler | null {
        BuildingEventHandler.jclinit();
        return BuildingEventHandler.jv_eventHandler;
    }
    static set eventHandler(value: BuildingEventHandler | null) {
        BuildingEventHandler.jclinit();
        BuildingEventHandler.jv_eventHandler = value;
    }
    static jclinit_eventHandler(): void {
        BuildingEventHandler.jv_eventHandler = new BuildingEventHandler().jinit_BuildingEventHandler_0();
    }
    

    jinit_BuildingEventHandler_0(): BuildingEventHandler {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicEventHandler_0();
        return this;
    }
    

    static getInstance(): BuildingEventHandler | null {
        return BuildingEventHandler.eventHandler;
    }
    

    process(eventObject: AllBinaryEventObject | null, eventListenerInterface: EventListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        let buildingEventListenerInterface: BuildingEventListenerInterface | null = (changetype<BuildingEventListenerInterface | null>(eventListenerInterface));
        buildingEventListenerInterface!.onBuildingEvent(changetype<RTSLayerEvent | null>(eventObject)); if (JThrowable.pending !== null) return;
    }
}

