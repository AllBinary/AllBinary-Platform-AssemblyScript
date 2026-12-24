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

@global export class RTSLayer2LogHelper extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.RTSLayer2LogHelper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RTSLayer2LogHelper.jclinitDone) return;
        const jsaved = JThrowable.take(); RTSLayer2LogHelper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RTSLayer2LogHelper.jclinitDone = true;
        RTSLayer2LogHelper.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: RTSLayer2LogHelper | null = null;
    static get instance(): RTSLayer2LogHelper | null {
        RTSLayer2LogHelper.jclinit();
        return RTSLayer2LogHelper.jv_instance;
    }
    static set instance(value: RTSLayer2LogHelper | null) {
        RTSLayer2LogHelper.jclinit();
        RTSLayer2LogHelper.jv_instance = value;
    }
    static jclinit_instance(): void {
        RTSLayer2LogHelper.jv_instance = new RTSLayer2LogHelper().jinit_RTSLayer2LogHelper_0();
    }

    jinit_RTSLayer2LogHelper_0(): RTSLayer2LogHelper {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): RTSLayer2LogHelper | null {
        return RTSLayer2LogHelper.instance;
    }
    

    steeringUp(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
    }
    

    steeringFireOrStop(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
    }
    

    buildingAbove(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
    }
    

    buildingChaseLeft(pathFindingLayerInterface: PathFindingLayerInterface | null, angle: i32): void {
    }
    

    buildingChaseRight(pathFindingLayerInterface: PathFindingLayerInterface | null, angle: i32): void {
    }
    

    buildingDown(pathFindingLayerInterface: PathFindingLayerInterface | null): void {
    }
    

    buildingChaseDown(pathFindingLayerInterface: PathFindingLayerInterface | null, angle: i32): void {
    }
    

    buildingChaseUp(pathFindingLayerInterface: PathFindingLayerInterface | null, angle: i32): void {
    }
    

    buildingLeft(): void {
    }
    

    buildingRight(): void {
    }
}

