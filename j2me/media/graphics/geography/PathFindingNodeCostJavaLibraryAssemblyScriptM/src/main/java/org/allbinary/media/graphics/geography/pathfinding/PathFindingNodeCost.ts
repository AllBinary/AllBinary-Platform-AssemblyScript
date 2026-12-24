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
// package org.allbinary.media.graphics.geography.pathfinding
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.string.CommonSeps
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.string.CommonLabels

@global export class PathFindingNodeCost extends PathFindingNode implements JComparable {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.PathFindingNodeCost";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PathFindingNodeCost.jclinitDone) return;
        const jsaved = JThrowable.take(); PathFindingNodeCost.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PathFindingNodeCost.jclinitDone = true;
        PathFindingNodeCost.jclinit_NULL_PATH_FINDING_NODE_COST_ARRAY_ARRAY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_PATH_FINDING_NODE_COST_ARRAY_ARRAY: StaticArray<StaticArray<PathFindingNodeCost | null> | null> | null = null;
    static get NULL_PATH_FINDING_NODE_COST_ARRAY_ARRAY(): StaticArray<StaticArray<PathFindingNodeCost | null> | null> | null {
        PathFindingNodeCost.jclinit();
        return PathFindingNodeCost.jv_NULL_PATH_FINDING_NODE_COST_ARRAY_ARRAY;
    }
    static set NULL_PATH_FINDING_NODE_COST_ARRAY_ARRAY(value: StaticArray<StaticArray<PathFindingNodeCost | null> | null> | null) {
        PathFindingNodeCost.jclinit();
        PathFindingNodeCost.jv_NULL_PATH_FINDING_NODE_COST_ARRAY_ARRAY = value;
    }
    static jclinit_NULL_PATH_FINDING_NODE_COST_ARRAY_ARRAY(): void {
        PathFindingNodeCost.jv_NULL_PATH_FINDING_NODE_COST_ARRAY_ARRAY = JArrays.new2<PathFindingNodeCost | null>(0, 0);
    }
    commonSeps: CommonSeps | null = null;
    pathFindingNodeCostInfoP: PathFindingNodeCostInfo | null = null;

    jfields_PathFindingNodeCost(): void {
    this.commonSeps = CommonSeps.getInstance();
    
    }
    

    jinit_PathFindingNodeCost_3(parent: Object | null, geographicMapCellPosition: GeographicMapCellPosition | null, pathFindingNodeCostInfo: PathFindingNodeCostInfo | null): PathFindingNodeCost {
        if (JThrowable.pending !== null) return this;
        super.jinit_PathFindingNode_2(parent, geographicMapCellPosition);
        this.jfields_PathFindingNodeCost();
        this.pathFindingNodeCostInfoP = pathFindingNodeCostInfo;
        if (this.geographicMapCellPosition == null) {
            { JThrowable.raise(new JException().jinit_JException_1("No GeographicMapCellPosition")); return this; }
        } if (JThrowable.pending !== null) return this;
        if (this.getPathFindingNodeCostInfo() == null) { if (JThrowable.pending !== null) return this;
            { JThrowable.raise(new JException().jinit_JException_1("No PathFindingNodeCostInfo")); return this; }
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getPathFindingNodeCostInfo(): PathFindingNodeCostInfo | null {
        return this.pathFindingNodeCostInfoP;
    }
    

    setPathFindingNodeCostInfo(pathFindingNodeCostInfo: PathFindingNodeCostInfo | null): void {
        if (JThrowable.pending !== null) return;
        this.pathFindingNodeCostInfoP = pathFindingNodeCostInfo;
    }
    

    compareTo(pathFindingNodeCost: PathFindingNodeCost | null): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.pathFindingNodeCostInfoP!.compareTo(pathFindingNodeCost!.pathFindingNodeCostInfoP);
    }
    

    toString0(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(jnp(JObject.jclassOf(this)).getName()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).COLON_SEP); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(JObject.jtoString(this.getPathFindingNodeCostInfo())); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Path: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(JObject.jtoString(this.geographicMapCellPosition)); if (JThrowable.pending !== null) return null;
        let pathFindingNode: PathFindingNode | null = changetype<PathFindingNode | null>(this.parent);
        while (pathFindingNode != null) {
            stringBuffer!.append(JObject.jtoString(pathFindingNode!.geographicMapCellPosition)); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(this.commonSeps!.SPACE); if (JThrowable.pending !== null) return null;
            pathFindingNode = changetype<PathFindingNode | null>(pathFindingNode!.parent);
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

