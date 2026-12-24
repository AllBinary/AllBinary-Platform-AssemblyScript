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
// package org.allbinary.game.layer
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringMaker

@global export class RTSLayer2SelectedLogHelper extends RTSLayer2LogHelper {

    jclassName(): string {
        return "org.allbinary.game.layer.RTSLayer2SelectedLogHelper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RTSLayer2SelectedLogHelper.jclinitDone) return;
        const jsaved = JThrowable.take(); RTSLayer2SelectedLogHelper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RTSLayer2SelectedLogHelper.jclinitDone = true;
        RTSLayer2SelectedLogHelper.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: RTSLayer2SelectedLogHelper | null = null;
    static get instanceC(): RTSLayer2SelectedLogHelper | null {
        RTSLayer2SelectedLogHelper.jclinit();
        return RTSLayer2SelectedLogHelper.jv_instanceC;
    }
    static set instanceC(value: RTSLayer2SelectedLogHelper | null) {
        RTSLayer2SelectedLogHelper.jclinit();
        RTSLayer2SelectedLogHelper.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        RTSLayer2SelectedLogHelper.jv_instanceC = new RTSLayer2SelectedLogHelper().jinit_RTSLayer2SelectedLogHelper_0();
    }
    logUtil: LogUtil | null = null;
    TRACK_TO_FIRE_OR_MOVE: string | null = null;
    BUILDING_CHASE: string | null = null;

    jfields_RTSLayer2SelectedLogHelper(): void {
    this.logUtil = LogUtil.getInstance();
    this.TRACK_TO_FIRE_OR_MOVE = "trackTo:fireOrMove";
    this.BUILDING_CHASE = "buildingChase";
    }

    jinit_RTSLayer2SelectedLogHelper_0(): RTSLayer2SelectedLogHelper {
        super.jinit_RTSLayer2LogHelper_0();
        this.jfields_RTSLayer2SelectedLogHelper();
        return this;
    }
    

    static getInstance(): RTSLayer2SelectedLogHelper | null {
        return RTSLayer2SelectedLogHelper.instanceC;
    }
    

    steeringUp(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(pathFindingLayerInterface)!.getName())).append(" steering - Up")), this, this.TRACK_TO_FIRE_OR_MOVE); if (JThrowable.pending !== null) return;
    }
    

    steeringFireOrStop(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(pathFindingLayerInterface)!.getName())).append(" steering - Fire/All Stop")), this, this.TRACK_TO_FIRE_OR_MOVE); if (JThrowable.pending !== null) return;
    }
    

    buildingAbove(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(pathFindingLayerInterface)!.getName())).append(" Building Above")), this, this.BUILDING_CHASE); if (JThrowable.pending !== null) return;
    }
    

    buildingChaseLeft(pathFindingLayerInterface: PathFindingLayerInterface | null, angle: i32): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(pathFindingLayerInterface)!.getName())).append(" steering - Going Left: ")).appendint(angle)), this, this.BUILDING_CHASE); if (JThrowable.pending !== null) return;
    }
    

    buildingChaseRight(pathFindingLayerInterface: PathFindingLayerInterface | null, angle: i32): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(pathFindingLayerInterface)!.getName())).append(" steering - Going Right: ")).appendint(angle)), this, this.BUILDING_CHASE); if (JThrowable.pending !== null) return;
    }
    

    buildingDown(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(pathFindingLayerInterface)!.getName())).append(" Building Below")), this, this.BUILDING_CHASE); if (JThrowable.pending !== null) return;
    }
    

    buildingChaseDown(pathFindingLayerInterface: PathFindingLayerInterface | null, angle: i32): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(pathFindingLayerInterface)!.getName())).append(" steering - Going Down: ")).appendint(angle)), this, this.BUILDING_CHASE); if (JThrowable.pending !== null) return;
    }
    

    buildingChaseUp(pathFindingLayerInterface: PathFindingLayerInterface | null, angle: i32): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(pathFindingLayerInterface)!.getName())).append(" steering - Going Up: ")).appendint(angle)), this, this.BUILDING_CHASE); if (JThrowable.pending !== null) return;
    }
    

    buildingLeft_1(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(pathFindingLayerInterface)!.getName())).append(" Building Left")), this, this.BUILDING_CHASE); if (JThrowable.pending !== null) return;
    }
    

    buildingRight_1(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(changetype<NamedInterface | null>(pathFindingLayerInterface)!.getName())).append(" Building Right")), this, this.BUILDING_CHASE); if (JThrowable.pending !== null) return;
    }
}

