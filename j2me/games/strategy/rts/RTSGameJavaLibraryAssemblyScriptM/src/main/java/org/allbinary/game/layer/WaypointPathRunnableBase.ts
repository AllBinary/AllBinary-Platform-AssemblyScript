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
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.math.LayerDistanceUtil
// import org.allbinary.thread.PriorityRunnable
// import org.allbinary.thread.RunnableInterface

@global export class WaypointPathRunnableBase extends JObject implements RunnableInterface, PriorityRunnable {

    jclassName(): string {
        return "org.allbinary.game.layer.WaypointPathRunnableBase";
    }
    layerDistanceUtil: LayerDistanceUtil | null = null;
    pathFindingLayer: PathFindingLayerInterface | null = null;
    targetPathFindingLayer: PathFindingLayerInterface | null = null;
    priorityP: i32 = 0;
    runningP: bool = false;

    jfields_WaypointPathRunnableBase(): void {
    this.layerDistanceUtil = LayerDistanceUtil.getInstance();
    this.pathFindingLayer = NullPathFindingLayer.NULL_PATH_FINDING_LAYER;
    this.targetPathFindingLayer = NullPathFindingLayer.NULL_PATH_FINDING_LAYER;
    this.priorityP = JInteger.MAX_VALUE;
    this.runningP = false;
    }

    jinit_WaypointPathRunnableBase_0(): WaypointPathRunnableBase {
        super.jinit_JObject_0();
        this.jfields_WaypointPathRunnableBase();
        return this;
    }
    

    isRunning(): bool {
        return this.runningP;
    }
    

    setRunning(isRunning: bool): void {
        if (JThrowable.pending !== null) return;
        this.runningP = isRunning;
    }
    

    setThread(thread: JThread | null): void {
    }
    

    setTargetLayer(waypointLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.targetPathFindingLayer = waypointLayer;
        this.setPriority(); if (JThrowable.pending !== null) return;
    }
    

    setPriority(): void {
        if (JThrowable.pending !== null) return;
        let pathFindingLayer: AllBinaryLayer | null = changetype<AllBinaryLayer | null>(this.pathFindingLayer);
        let targetLayer: AllBinaryLayer | null = changetype<AllBinaryLayer | null>(this.targetPathFindingLayer);
        if (targetLayer != null) {
            let distance: i32 = this.layerDistanceUtil!.getDistance(targetLayer, pathFindingLayer); if (JThrowable.pending !== null) return;
            let distanceCategory: i32 = distance / 70; if (JThrowable.pending !== null) return;
            this.priorityP = distanceCategory;
        } if (JThrowable.pending !== null) return;
    }
    

    getTargetLayer(): PathFindingLayerInterface | null {
        return this.targetPathFindingLayer;
    }
    

    setUnitLayer(unitLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.pathFindingLayer = unitLayer;
    }
    

    getPriority(): i32 {
        return this.priorityP;
    }
    

    isDone(): bool {
        return true;
    }
    

    run(): void {
    }
    

    reset(): void {
    }
}

