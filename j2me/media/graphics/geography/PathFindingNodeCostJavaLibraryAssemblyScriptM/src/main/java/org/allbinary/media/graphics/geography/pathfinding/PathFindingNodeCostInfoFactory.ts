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
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition

@global export class PathFindingNodeCostInfoFactory extends PathFindingNodeCostInfoFactoryBase {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.PathFindingNodeCostInfoFactory";
    }
    pathFindingNodeCostInfoAdjacencyList: StaticArray<StaticArray<PathFindingNodeCostInfo | null> | null> | null = null;

    jfields_PathFindingNodeCostInfoFactory(): void {
    
    }
    

    jinit_PathFindingNodeCostInfoFactory_1(max_: i32): PathFindingNodeCostInfoFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_PathFindingNodeCostInfoFactoryBase_0();
        this.jfields_PathFindingNodeCostInfoFactory();
        this.pathFindingNodeCostInfoAdjacencyList = JArrays.new2<PathFindingNodeCostInfo | null>(max_, max_);
        return this;
    }
    

    create(geographicMapInterface: BasicGeographicMap | null, goingToGeographicMapCellPosition: GeographicMapCellPosition | null, geographicMapCellPosition: GeographicMapCellPosition | null, costFromStart: i64, costToEnd: i64): void {
        if (JThrowable.pending !== null) return;
        this.getInstance4(goingToGeographicMapCellPosition, geographicMapCellPosition, costFromStart, costToEnd); if (JThrowable.pending !== null) return;
    }
    

    getInstance4(goingToGeographicMapCellPosition: GeographicMapCellPosition | null, geographicMapCellPosition: GeographicMapCellPosition | null, costFromStart: i64, costToEnd: i64): PathFindingNodeCostInfo | null {
        if (JThrowable.pending !== null) return null;
        let pathFindingNodeCostInfo: PathFindingNodeCostInfo | null = this.getInstance2(goingToGeographicMapCellPosition, geographicMapCellPosition); if (JThrowable.pending !== null) return null;
        if (pathFindingNodeCostInfo == null) {
            { const jt = new PathFindingNodeCostInfo().jinit_PathFindingNodeCostInfo_2(costFromStart, costToEnd); if (JThrowable.pending !== null) return null; pathFindingNodeCostInfo = jt; }; if (JThrowable.pending !== null) return null;
            pathFindingNodeCostInfo!.setCalculatedTotalCost(); if (JThrowable.pending !== null) return null;
            JArrays.put(JArrays.get(this.pathFindingNodeCostInfoAdjacencyList, geographicMapCellPosition!.getId()), goingToGeographicMapCellPosition!.getId(), pathFindingNodeCostInfo); if (JThrowable.pending !== null) return null;
        } else {
            pathFindingNodeCostInfo!.setCostFromStart(costFromStart); if (JThrowable.pending !== null) return null;
            pathFindingNodeCostInfo!.setCostToEnd(costToEnd); if (JThrowable.pending !== null) return null;
            pathFindingNodeCostInfo!.setCalculatedTotalCost(); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return pathFindingNodeCostInfo;
    }
    

    getInstance2(goingToFromGeographicMapCellPosition: GeographicMapCellPosition | null, geographicMapCellPosition: GeographicMapCellPosition | null): PathFindingNodeCostInfo | null {
        if (JThrowable.pending !== null) return null;
        return JArrays.get(JArrays.get(this.pathFindingNodeCostInfoAdjacencyList, geographicMapCellPosition!.getId()), goingToFromGeographicMapCellPosition!.getId());
    }
    

    getTotalCost(geographicMapInterface: BasicGeographicMap | null, comingFromGeographicMapCellPosition: GeographicMapCellPosition | null, geographicMapCellPosition: GeographicMapCellPosition | null): i64 {
        if (JThrowable.pending !== null) return 0;
        return jnp(this.getInstance2(comingFromGeographicMapCellPosition, geographicMapCellPosition)).totalCostP;
    }
}

