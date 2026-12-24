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
// package org.allbinary.media.graphics.geography.pathfinding
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition

@global export class PathFindingNodeCostInfoFactoryBase extends JObject implements PathFindingNodeCostInfoFactoryBaseInterface {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.PathFindingNodeCostInfoFactoryBase";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PathFindingNodeCostInfoFactoryBase.jclinitDone) return;
        const jsaved = JThrowable.take(); PathFindingNodeCostInfoFactoryBase.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PathFindingNodeCostInfoFactoryBase.jclinitDone = true;
        PathFindingNodeCostInfoFactoryBase.jclinit_NULL_PATH_FINDING_NODE_COST_INFO_FACTORY_BASE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_PATH_FINDING_NODE_COST_INFO_FACTORY_BASE: PathFindingNodeCostInfoFactoryBase | null = null;
    static get NULL_PATH_FINDING_NODE_COST_INFO_FACTORY_BASE(): PathFindingNodeCostInfoFactoryBase | null {
        PathFindingNodeCostInfoFactoryBase.jclinit();
        return PathFindingNodeCostInfoFactoryBase.jv_NULL_PATH_FINDING_NODE_COST_INFO_FACTORY_BASE;
    }
    static set NULL_PATH_FINDING_NODE_COST_INFO_FACTORY_BASE(value: PathFindingNodeCostInfoFactoryBase | null) {
        PathFindingNodeCostInfoFactoryBase.jclinit();
        PathFindingNodeCostInfoFactoryBase.jv_NULL_PATH_FINDING_NODE_COST_INFO_FACTORY_BASE = value;
    }
    static jclinit_NULL_PATH_FINDING_NODE_COST_INFO_FACTORY_BASE(): void {
        PathFindingNodeCostInfoFactoryBase.jv_NULL_PATH_FINDING_NODE_COST_INFO_FACTORY_BASE = new PathFindingNodeCostInfoFactoryBase().jinit_PathFindingNodeCostInfoFactoryBase_0();
    }

    jinit_PathFindingNodeCostInfoFactoryBase_0(): PathFindingNodeCostInfoFactoryBase {
        super.jinit_JObject_0();
        return this;
    }
    

    create(geographicMapInterface: BasicGeographicMap | null, comingFromGeographicMapCellPosition: GeographicMapCellPosition | null, geographicMapCellPosition: GeographicMapCellPosition | null, costFromStart: i64, costToEnd: i64): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    getTotalCost(geographicMapInterface: BasicGeographicMap | null, comingFromGeographicMapCellPosition: GeographicMapCellPosition | null, geographicMapCellPosition: GeographicMapCellPosition | null): i64 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
}

