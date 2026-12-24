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
// package org.allbinary.game.layer.waypoint

@global export class WaypointInfoHudPaintableSingleton extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.WaypointInfoHudPaintableSingleton";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (WaypointInfoHudPaintableSingleton.jclinitDone) return;
        const jsaved = JThrowable.take(); WaypointInfoHudPaintableSingleton.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        WaypointInfoHudPaintableSingleton.jclinitDone = true;
        WaypointInfoHudPaintableSingleton.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: WaypointInfoHudPaintable | null = null;
    static get instance(): WaypointInfoHudPaintable | null {
        WaypointInfoHudPaintableSingleton.jclinit();
        return WaypointInfoHudPaintableSingleton.jv_instance;
    }
    static set instance(value: WaypointInfoHudPaintable | null) {
        WaypointInfoHudPaintableSingleton.jclinit();
        WaypointInfoHudPaintableSingleton.jv_instance = value;
    }
    static jclinit_instance(): void {
        WaypointInfoHudPaintableSingleton.jv_instance = new WaypointInfoHudPaintable().jinit_WaypointInfoHudPaintable_0();
    }

    jinit_WaypointInfoHudPaintableSingleton_0(): WaypointInfoHudPaintableSingleton {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): WaypointInfoHudPaintable | null {
        return WaypointInfoHudPaintableSingleton.instance;
    }
}

