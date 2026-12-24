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
// package org.allbinary.game.input.form
// import org.allbinary.game.layer.NullPathFindingLayer
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.game.layer.waypoint.WaypointLayer

@global export class PrimaryWaypointHelper extends JObject {

    jclassName(): string {
        return "org.allbinary.game.input.form.PrimaryWaypointHelper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PrimaryWaypointHelper.jclinitDone) return;
        const jsaved = JThrowable.take(); PrimaryWaypointHelper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PrimaryWaypointHelper.jclinitDone = true;
        PrimaryWaypointHelper.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PrimaryWaypointHelper | null = null;
    static get instance(): PrimaryWaypointHelper | null {
        PrimaryWaypointHelper.jclinit();
        return PrimaryWaypointHelper.jv_instance;
    }
    static set instance(value: PrimaryWaypointHelper | null) {
        PrimaryWaypointHelper.jclinit();
        PrimaryWaypointHelper.jv_instance = value;
    }
    static jclinit_instance(): void {
        PrimaryWaypointHelper.jv_instance = new PrimaryWaypointHelper().jinit_PrimaryWaypointHelper_0();
    }
    waypointLayer: PathFindingLayerInterface | null = null;

    jfields_PrimaryWaypointHelper(): void {
    this.waypointLayer = NullPathFindingLayer.NULL_PATH_FINDING_LAYER;
    }
    

    static getInstance(): PrimaryWaypointHelper | null {
        return PrimaryWaypointHelper.instance;
    }
    

    jinit_PrimaryWaypointHelper_0(): PrimaryWaypointHelper {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_PrimaryWaypointHelper();
        return this;
    }
    

    getWaypointLayer(): PathFindingLayerInterface | null {
        return this.waypointLayer;
    }
    

    setWaypointLayer(waypointLayer: WaypointLayer | null): void {
        if (JThrowable.pending !== null) return;
        this.waypointLayer = waypointLayer;
    }
}

