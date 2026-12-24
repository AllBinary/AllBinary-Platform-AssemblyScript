/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// import org.allbinary.game.layer.PathFindingLayerInterface

@global export class WaypointRunnableLogHelper extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.WaypointRunnableLogHelper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (WaypointRunnableLogHelper.jclinitDone) return;
        const jsaved = JThrowable.take(); WaypointRunnableLogHelper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        WaypointRunnableLogHelper.jclinitDone = true;
        WaypointRunnableLogHelper.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: WaypointRunnableLogHelper | null = null;
    static get instance(): WaypointRunnableLogHelper | null {
        WaypointRunnableLogHelper.jclinit();
        return WaypointRunnableLogHelper.jv_instance;
    }
    static set instance(value: WaypointRunnableLogHelper | null) {
        WaypointRunnableLogHelper.jclinit();
        WaypointRunnableLogHelper.jv_instance = value;
    }
    static jclinit_instance(): void {
        WaypointRunnableLogHelper.jv_instance = new WaypointRunnableLogHelper().jinit_WaypointRunnableLogHelper_0();
    }

    jinit_WaypointRunnableLogHelper_0(): WaypointRunnableLogHelper {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): WaypointRunnableLogHelper | null {
        return WaypointRunnableLogHelper.instance;
    }
    

    start(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
    }
    

    end(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
    }
}

