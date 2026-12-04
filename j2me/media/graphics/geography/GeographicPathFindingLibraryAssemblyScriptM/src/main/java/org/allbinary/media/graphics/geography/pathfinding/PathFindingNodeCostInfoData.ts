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
    @lazy static jv_instance: PathFindingNodeCostInfoData | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): PathFindingNodeCostInfoData | null {
        if (!PathFindingNodeCostInfoData.js_instance) {
            PathFindingNodeCostInfoData.js_instance = true;
            PathFindingNodeCostInfoData.jv_instance = new PathFindingNodeCostInfoData().jinit_PathFindingNodeCostInfoData_0();
        }
        return PathFindingNodeCostInfoData.jv_instance;
    }
    static set instance(value: PathFindingNodeCostInfoData | null) {
        PathFindingNodeCostInfoData.js_instance = true;
        PathFindingNodeCostInfoData.jv_instance = value;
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
        super.jinit_JObject_0();
        this.jfields_PathFindingNodeCostInfoData();
        return this;
    }
}

