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
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListUtil

@global export class PathFindingInfo extends JObject implements PathFindingInfoInterface {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.PathFindingInfo";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PathFindingInfo.jclinitDone) return;
        const jsaved = JThrowable.take(); PathFindingInfo.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PathFindingInfo.jclinitDone = true;
        PathFindingInfo.jclinit_NULL_PATH_FINDING_INFO(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_PATH_FINDING_INFO: PathFindingInfo | null = null;
    static get NULL_PATH_FINDING_INFO(): PathFindingInfo | null {
        PathFindingInfo.jclinit();
        return PathFindingInfo.jv_NULL_PATH_FINDING_INFO;
    }
    static set NULL_PATH_FINDING_INFO(value: PathFindingInfo | null) {
        PathFindingInfo.jclinit();
        PathFindingInfo.jv_NULL_PATH_FINDING_INFO = value;
    }
    static jclinit_NULL_PATH_FINDING_INFO(): void {
        PathFindingInfo.jv_NULL_PATH_FINDING_INFO = new PathFindingInfo().jinit_PathFindingInfo_3(PathFindingNodeCostInfoFactoryBase.NULL_PATH_FINDING_NODE_COST_INFO_FACTORY_BASE, jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance(), jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance());
    }
    pathFinder: GeographicPathFinderBase | null = null;
    startPathFindingNodeList: BasicArrayList | null = null;
    endPathFindingNodeList: BasicArrayList | null = null;
    pathFindingNodeCostInfoFactoryInterface: PathFindingNodeCostInfoFactoryBase | null = null;

    jfields_PathFindingInfo(): void {
    this.pathFinder = GeographicPathFinderBase.NULL_GEOGRAPHIC_PATH_FINDER_BASE;
    
    
    
    }
    

    jinit_PathFindingInfo_3(pathFindingNodeCostInfoFactoryInterface: PathFindingNodeCostInfoFactoryBase | null, startPathFindingNodeList: BasicArrayList | null, endPathFindingNodeList: BasicArrayList | null): PathFindingInfo {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_PathFindingInfo();
        this.pathFindingNodeCostInfoFactoryInterface = pathFindingNodeCostInfoFactoryInterface;
        this.startPathFindingNodeList = startPathFindingNodeList;
        this.endPathFindingNodeList = endPathFindingNodeList;
        return this;
    }
    

    getStartPathFindingNodeList(): BasicArrayList | null {
        return this.startPathFindingNodeList;
    }
    

    getEndPathFindingNodeList(): BasicArrayList | null {
        return this.endPathFindingNodeList;
    }
    

    getPathFinder(): GeographicPathFinderBase | null {
        return this.pathFinder;
    }
    

    addStartPathFindingNode(startPathFindingNode: PathFindingNode | null): void {
        if (JThrowable.pending !== null) return;
        this.startPathFindingNodeList!.add(startPathFindingNode); if (JThrowable.pending !== null) return;
    }
    

    addEndPathFindingNode(endPathFindingNode: PathFindingNode | null): void {
        if (JThrowable.pending !== null) return;
        this.endPathFindingNodeList!.add(endPathFindingNode); if (JThrowable.pending !== null) return;
    }
    

    setPathFinder(pathFinder: GeographicPathFinderBase | null): void {
        if (JThrowable.pending !== null) return;
        this.pathFinder = pathFinder;
    }
    

    getPathFindingNodeCostInfoFactoryInterface(): PathFindingNodeCostInfoFactoryBase | null {
        return this.pathFindingNodeCostInfoFactoryInterface;
    }
}

