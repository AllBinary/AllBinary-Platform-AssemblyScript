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
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.string.StringMaker

@global export class WaypointRunnableSelectedLogHelper extends WaypointRunnableLogHelper {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.WaypointRunnableSelectedLogHelper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (WaypointRunnableSelectedLogHelper.jclinitDone) return;
        const jsaved = JThrowable.take(); WaypointRunnableSelectedLogHelper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        WaypointRunnableSelectedLogHelper.jclinitDone = true;
        WaypointRunnableSelectedLogHelper.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: WaypointRunnableSelectedLogHelper | null = null;
    static get instanceC(): WaypointRunnableSelectedLogHelper | null {
        WaypointRunnableSelectedLogHelper.jclinit();
        return WaypointRunnableSelectedLogHelper.jv_instanceC;
    }
    static set instanceC(value: WaypointRunnableSelectedLogHelper | null) {
        WaypointRunnableSelectedLogHelper.jclinit();
        WaypointRunnableSelectedLogHelper.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        WaypointRunnableSelectedLogHelper.jv_instanceC = new WaypointRunnableSelectedLogHelper().jinit_WaypointRunnableSelectedLogHelper_0();
    }
    logUtil: LogUtil | null = null;
    commonStrings: CommonStrings | null = null;

    jfields_WaypointRunnableSelectedLogHelper(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    }

    jinit_WaypointRunnableSelectedLogHelper_0(): WaypointRunnableSelectedLogHelper {
        super.jinit_WaypointRunnableLogHelper_0();
        this.jfields_WaypointRunnableSelectedLogHelper();
        return this;
    }
    

    static getInstance(): WaypointRunnableSelectedLogHelper | null {
        return WaypointRunnableSelectedLogHelper.instanceC;
    }
    

    start(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(pathFindingLayerInterface)!.getName())).append(this.commonStrings!.START_RUNNABLE)), this, this.commonStrings!.RUN); if (JThrowable.pending !== null) return;
    }
    

    end(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(pathFindingLayerInterface)!.getName())).append(this.commonStrings!.END_RUNNABLE)), this, this.commonStrings!.RUN); if (JThrowable.pending !== null) return;
    }
}

