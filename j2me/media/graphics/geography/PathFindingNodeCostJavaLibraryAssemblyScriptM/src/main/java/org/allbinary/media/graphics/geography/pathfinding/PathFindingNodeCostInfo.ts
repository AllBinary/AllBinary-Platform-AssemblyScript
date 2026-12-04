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
// import org.allbinary.string.CommonLabels

@global export class PathFindingNodeCostInfo extends JObject implements JComparable {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.PathFindingNodeCostInfo";
    }
    pathFindingNodeCostInfoData: PathFindingNodeCostInfoData | null = null;
    costFromStartP: i64 = 0;
    costToEndP: i64 = 0;
    totalCostP: i64 = 0;

    jfields_PathFindingNodeCostInfo(): void {
    this.pathFindingNodeCostInfoData = PathFindingNodeCostInfoData.getInstance();
    
    
    this.totalCostP = 0;
    }
    

    jinit_PathFindingNodeCostInfo_2(costFromStart: i64, costToGoal: i64): PathFindingNodeCostInfo {
        super.jinit_JObject_0();
        this.jfields_PathFindingNodeCostInfo();
        this.costFromStartP = costFromStart;
        this.costToEndP = costToGoal;
        this.setCalculatedTotalCost(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setCostToEnd(costToEnd: i64): void {
        this.costToEndP = costToEnd;
    }
    

    setTotalCost(totalCost: i64): void {
        this.totalCostP = totalCost;
    }
    

    setCalculatedTotalCost(): void {
        this.totalCostP = this.costFromStartP + this.costToEndP;
        if (this.totalCostP > (<i64>(this.pathFindingNodeCostInfoData!.MAX_NODE_COST))) {
            { JThrowable.raise(new JException().jinit_JException_1("Max Cost Exceeded")); return; }
        } if (JThrowable.pending !== null) return;
    }
    

    setCostFromStart(cost: i64): void {
        this.costFromStartP = cost;
    }
    

    addCostFromStart(cost: i64): void {
        this.costFromStartP += cost;
    }
    

    compareTo(pathFindingNodeCostInfo: PathFindingNodeCostInfo | null): i32 {
        if (this.totalCostP < pathFindingNodeCostInfo!.totalCostP) {
            return -1;
        } else if (this.totalCostP > pathFindingNodeCostInfo!.totalCostP) {
            return 1;
        }
        return 0;
    }
    

    toString0(): string | null {
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(JObject.jclassOf(this)!.getName()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(CommonLabels.getInstance()!.COLON_SEP); if (JThrowable.pending !== null) return null;
        stringBuffer!.append("CostFromStart: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendlong(this.costFromStartP); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" CostToEnd: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendlong(this.costToEndP); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" TotalCost: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendlong(this.totalCostP); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

