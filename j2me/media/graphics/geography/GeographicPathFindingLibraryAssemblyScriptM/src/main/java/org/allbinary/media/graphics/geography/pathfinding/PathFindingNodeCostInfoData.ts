/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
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
// package org.allbinary.media.graphics.geography.pathfinding

@global export class PathFindingNodeCostInfoData extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.PathFindingNodeCostInfoData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PathFindingNodeCostInfoData.jclinitDone) return;
        const jsaved = JThrowable.take(); PathFindingNodeCostInfoData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PathFindingNodeCostInfoData.jclinitDone = true;
        PathFindingNodeCostInfoData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PathFindingNodeCostInfoData | null = null;
    static get instance(): PathFindingNodeCostInfoData | null {
        PathFindingNodeCostInfoData.jclinit();
        return PathFindingNodeCostInfoData.jv_instance;
    }
    static set instance(value: PathFindingNodeCostInfoData | null) {
        PathFindingNodeCostInfoData.jclinit();
        PathFindingNodeCostInfoData.jv_instance = value;
    }
    static jclinit_instance(): void {
        PathFindingNodeCostInfoData.jv_instance = new PathFindingNodeCostInfoData().jinit_PathFindingNodeCostInfoData_0();
    }
    MAX_TOTAL_COST: i32 = 0;
    MAX_NODE_COST: i32 = 0;

    jfields_PathFindingNodeCostInfoData(): void {
    this.MAX_TOTAL_COST = JInteger.MAX_VALUE;
    this.MAX_NODE_COST = JInteger.MAX_VALUE / 10000;
    }
    

    static getInstance(): PathFindingNodeCostInfoData | null {
        return PathFindingNodeCostInfoData.instance;
    }
    

    jinit_PathFindingNodeCostInfoData_0(): PathFindingNodeCostInfoData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_PathFindingNodeCostInfoData();
        return this;
    }
}

