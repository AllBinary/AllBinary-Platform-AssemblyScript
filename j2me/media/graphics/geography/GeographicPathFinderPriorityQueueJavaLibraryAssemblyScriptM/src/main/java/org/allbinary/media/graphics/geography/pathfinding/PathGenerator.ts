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
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.util.BasicArrayList

@global export class PathGenerator extends JObject implements PathGeneratorInterface {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.PathGenerator";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PathGenerator.jclinitDone) return;
        const jsaved = JThrowable.take(); PathGenerator.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PathGenerator.jclinitDone = true;
        PathGenerator.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: PathGenerator | null = null;
    static get SINGLETON(): PathGenerator | null {
        PathGenerator.jclinit();
        return PathGenerator.jv_SINGLETON;
    }
    static set SINGLETON(value: PathGenerator | null) {
        PathGenerator.jclinit();
        PathGenerator.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        PathGenerator.jv_SINGLETON = new PathGenerator().jinit_PathGenerator_0();
    }
    

    static getInstance(): PathGenerator | null {
        return PathGenerator.SINGLETON;
    }
    

    jinit_PathGenerator_0(): PathGenerator {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    init(geographicMapInterface: Object | null, totalPaths: i32): void {
    }
    

    getInstanceNoCache(geographicMapInterface: BasicGeographicMap | null, pathFindingInfo: PathFindingInfo | null, totalPaths: i32): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let geographicMapCellPositionBasicArrayList: BasicArrayList | null = this.create(geographicMapInterface, pathFindingInfo, totalPaths); if (JThrowable.pending !== null) return null;
        return geographicMapCellPositionBasicArrayList;
    }
    

    createList(geographicMapInterface: BasicGeographicMap | null, geographicMapCellHistory: GeographicMapCellHistory | null, pathFindingInfo: PathFindingInfo | null, totalPaths: i32): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    create(geographicMapInterface: BasicGeographicMap | null, pathFindingInfo: PathFindingInfo | null, totalPaths: i32): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let startPathFindingNodeList: BasicArrayList | null = pathFindingInfo!.getStartPathFindingNodeList(); if (JThrowable.pending !== null) return null;
        let endPathFindingNodeList: BasicArrayList | null = pathFindingInfo!.getEndPathFindingNodeList(); if (JThrowable.pending !== null) return null;
        let geographicPathFinderInterface: GeographicPathFinderBase | null = pathFindingInfo!.getPathFinder(); if (JThrowable.pending !== null) return null;
        let geographicMapCellPositionBasicArrayList: BasicArrayList | null = geographicPathFinderInterface!.searchTotalPath(startPathFindingNodeList, endPathFindingNodeList, totalPaths); if (JThrowable.pending !== null) return null;
        return geographicMapCellPositionBasicArrayList;
    }
    

    createN(geographicMapInterface: BasicGeographicMap | null, pathFindingInfo: PathFindingInfo | null, totalPaths: i32, multipassState: MultipassState | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let startPathFindingNodeList: BasicArrayList | null = pathFindingInfo!.getStartPathFindingNodeList(); if (JThrowable.pending !== null) return null;
        let endPathFindingNodeList: BasicArrayList | null = pathFindingInfo!.getEndPathFindingNodeList(); if (JThrowable.pending !== null) return null;
        let geographicPathFinderInterface: GeographicPathFinderBase | null = pathFindingInfo!.getPathFinder(); if (JThrowable.pending !== null) return null;
        let geographicMapCellPositionBasicArrayList: BasicArrayList | null = geographicPathFinderInterface!.searchTotalPathN(startPathFindingNodeList, endPathFindingNodeList, totalPaths, multipassState); if (JThrowable.pending !== null) return null;
        return geographicMapCellPositionBasicArrayList;
    }
    

    isValid(pathList: BasicArrayList | null, geographicMapCellHistory: GeographicMapCellHistory | null): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
}

