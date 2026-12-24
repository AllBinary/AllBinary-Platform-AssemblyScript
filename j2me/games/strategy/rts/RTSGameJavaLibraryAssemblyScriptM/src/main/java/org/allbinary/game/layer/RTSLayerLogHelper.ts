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
// import org.allbinary.math.AngleInfo
// import org.allbinary.math.NamedAngle
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.util.BasicArrayList

@global export class RTSLayerLogHelper extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.RTSLayerLogHelper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RTSLayerLogHelper.jclinitDone) return;
        const jsaved = JThrowable.take(); RTSLayerLogHelper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RTSLayerLogHelper.jclinitDone = true;
        RTSLayerLogHelper.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: RTSLayerLogHelper | null = null;
    static get instance(): RTSLayerLogHelper | null {
        RTSLayerLogHelper.jclinit();
        return RTSLayerLogHelper.jv_instance;
    }
    static set instance(value: RTSLayerLogHelper | null) {
        RTSLayerLogHelper.jclinit();
        RTSLayerLogHelper.jv_instance = value;
    }
    static jclinit_instance(): void {
        RTSLayerLogHelper.jv_instance = new RTSLayerLogHelper().jinit_RTSLayerLogHelper_0();
    }

    jinit_RTSLayerLogHelper_0(): RTSLayerLogHelper {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): RTSLayerLogHelper | null {
        return RTSLayerLogHelper.instance;
    }
    

    setClosestGeographicMapCellHistory(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, pathsList: BasicArrayList | null): void {
    }
    

    trackTo(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, nextUnvisitedPathGeographicMapCellPosition: GeographicMapCellPosition | null, dx: i32, dy: i32, reason: string | null): void {
    }
    

    turnTo(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, dx: i32, dy: i32, angleInfo: AngleInfo | null, angle: i32, movementAngle: NamedAngle | null, evading: bool, targetAngle: i32): void {
    }
    

    doneMoving(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    closeEnough(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    movingLeft(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    movingRight(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    movingUp(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    movingDown(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    currentMoveEnded(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    evade(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    rotateLeft(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    rotateRight(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    handle(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, movementAngle: NamedAngle | null): void {
    }
    

    noRotation(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null): void {
    }
    

    notOnPath(associatedAdvancedRTSGameLayer: PathFindingLayerInterface | null, geographicMapCellHistory: GeographicMapCellHistory | null, currentGeographicMapCellPosition: GeographicMapCellPosition | null, pathList: BasicArrayList | null): void {
    }
}

