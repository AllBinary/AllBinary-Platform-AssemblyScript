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
// package org.allbinary.game.layer.waypoint.event
// import org.allbinary.game.identification.Group

@global export class WaypointEventHandlerFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.event.WaypointEventHandlerFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (WaypointEventHandlerFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); WaypointEventHandlerFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        WaypointEventHandlerFactory.jclinitDone = true;
        WaypointEventHandlerFactory.jclinit_eventHandlerArray(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_eventHandlerArray: StaticArray<WaypointEventHandler | null> | null = null;
    static get eventHandlerArray(): StaticArray<WaypointEventHandler | null> | null {
        WaypointEventHandlerFactory.jclinit();
        return WaypointEventHandlerFactory.jv_eventHandlerArray;
    }
    static set eventHandlerArray(value: StaticArray<WaypointEventHandler | null> | null) {
        WaypointEventHandlerFactory.jclinit();
        WaypointEventHandlerFactory.jv_eventHandlerArray = value;
    }
    static jclinit_eventHandlerArray(): void {
        WaypointEventHandlerFactory.jv_eventHandlerArray = StaticArray.fromArray<WaypointEventHandler | null>([new WaypointEventHandler().jinit_WaypointEventHandler_0(), new WaypointEventHandler().jinit_WaypointEventHandler_0(), new WaypointEventHandler().jinit_WaypointEventHandler_0(), new WaypointEventHandler().jinit_WaypointEventHandler_0(), new WaypointEventHandler().jinit_WaypointEventHandler_0(), new WaypointEventHandler().jinit_WaypointEventHandler_0(), new WaypointEventHandler().jinit_WaypointEventHandler_0(), new WaypointEventHandler().jinit_WaypointEventHandler_0(), new WaypointEventHandler().jinit_WaypointEventHandler_0(), new WaypointEventHandler().jinit_WaypointEventHandler_0()]);
    }

    jinit_WaypointEventHandlerFactory_0(): WaypointEventHandlerFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance1(groupInterface: Group | null): WaypointEventHandler | null {
        if (JThrowable.pending !== null) return null;
        let groupId: i32 = (<i32>(groupInterface!.getGroupId())); if (JThrowable.pending !== null) return null;
        return JArrays.get(WaypointEventHandlerFactory.eventHandlerArray, groupId);
    }
    

    static removeAll(): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = WaypointEventHandlerFactory.eventHandlerArray!.length - 1; index >= 0; index--) {
            jnp(JArrays.get(WaypointEventHandlerFactory.eventHandlerArray, index)).removeAllListeners(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

