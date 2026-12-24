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
// package org.allbinary.game.media.graphics.geography.map.racetrack
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.BasicGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.racetrack.BasePathFindingInfoFactory
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackRoadsGeographicMapCellHistoryFactory
// import org.allbinary.media.graphics.geography.pathfinding.PathFinder
// import org.allbinary.media.graphics.geography.pathfinding.PathFindingInfo
// import org.allbinary.media.graphics.geography.pathfinding.PathFindingNodeCostInfoFactory
// import org.allbinary.util.BasicArrayListS

//1.4.2
@global export class PathFindingInfoFactory extends BasePathFindingInfoFactory {

    jclassName(): string {
        return "org.allbinary.game.media.graphics.geography.map.racetrack.PathFindingInfoFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PathFindingInfoFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); PathFindingInfoFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PathFindingInfoFactory.jclinitDone = true;
        PathFindingInfoFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
        PathFindingInfoFactory.jclinit_MAX(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PathFindingInfoFactory | null = null;
    static get instance(): PathFindingInfoFactory | null {
        PathFindingInfoFactory.jclinit();
        return PathFindingInfoFactory.jv_instance;
    }
    static set instance(value: PathFindingInfoFactory | null) {
        PathFindingInfoFactory.jclinit();
        PathFindingInfoFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        PathFindingInfoFactory.jv_instance = new PathFindingInfoFactory().jinit_PathFindingInfoFactory_0();
    }
    @lazy static jv_MAX: i32 = 0;
    static get MAX(): i32 {
        PathFindingInfoFactory.jclinit();
        return PathFindingInfoFactory.jv_MAX;
    }
    static set MAX(value: i32) {
        PathFindingInfoFactory.jclinit();
        PathFindingInfoFactory.jv_MAX = value;
    }
    static jclinit_MAX(): void {
        PathFindingInfoFactory.jv_MAX = 32768;
    }
    pathFindingInfo: PathFindingInfo | null = null;
    pathFinder: PathFinder | null = null;

    jfields_PathFindingInfoFactory(): void {
    
    
    }
    

    static getInstance(): PathFindingInfoFactory | null {
        return PathFindingInfoFactory.instance;
    }
    

    static initMax(max_: i32): void {
        if (JThrowable.pending !== null) return;
        PathFindingInfoFactory.MAX = max_;
    }
    

    jinit_PathFindingInfoFactory_0(): PathFindingInfoFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasePathFindingInfoFactory_0();
        this.jfields_PathFindingInfoFactory();
        { const jt = new PathFindingInfo().jinit_PathFindingInfo_3(new PathFindingNodeCostInfoFactory().jinit_PathFindingNodeCostInfoFactory_1(PathFindingInfoFactory.MAX), new BasicArrayListS().jinit_BasicArrayListS_1(1), new BasicArrayListS().jinit_BasicArrayListS_1(1)); if (JThrowable.pending !== null) return this; this.pathFindingInfo = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new PathFinder().jinit_PathFinder_0(); if (JThrowable.pending !== null) return this; this.pathFinder = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getInstancePathFindingInfo(geographicMapInterface: BasicGeographicMap | null, mapArray: StaticArray<StaticArray<i32> | null> | null): PathFindingInfo | null {
        if (JThrowable.pending !== null) return null;
        let pathFindingInfo: PathFindingInfo | null = new PathFindingInfo().jinit_PathFindingInfo_3(this.pathFindingInfo!.getPathFindingNodeCostInfoFactoryInterface(), new BasicArrayListS().jinit_BasicArrayListS_1(1), new BasicArrayListS().jinit_BasicArrayListS_1(1)); if (JThrowable.pending !== null) return null;
        jnp<GeographicMapCellHistory | null>(RaceTrackRoadsGeographicMapCellHistoryFactory.getInstance()).init(); if (JThrowable.pending !== null) return null;
        this.init(geographicMapInterface, pathFindingInfo, mapArray); if (JThrowable.pending !== null) return null;
        this.pathFinder!.init(geographicMapInterface); if (JThrowable.pending !== null) return null;
        pathFindingInfo!.setPathFinder(this.pathFinder); if (JThrowable.pending !== null) return null;
        return pathFindingInfo;
    }
    

    init(geographicMapInterface: BasicGeographicMap | null, pathFindingInfo: PathFindingInfo | null, mapArray: StaticArray<StaticArray<i32> | null> | null): void {
        if (JThrowable.pending !== null) return;
        super.init(geographicMapInterface, pathFindingInfo, mapArray); if (JThrowable.pending !== null) return;
        this.buildPathFindingNodes(geographicMapInterface, pathFindingInfo, mapArray); if (JThrowable.pending !== null) return;
    }
    

    buildPathFindingNodesForCellPosition(geographicMapInterface: BasicGeographicMap | null, pathFindingInfo: PathFindingInfo | null, mapArray: StaticArray<StaticArray<i32> | null> | null, cellPosition: GeographicMapCellPosition | null): void {
    }
    

    buildPathFindingNodes(geographicMapInterface: BasicGeographicMap | null, pathFindingInfo: PathFindingInfo | null, mapArray: StaticArray<StaticArray<i32> | null> | null): void {
        if (JThrowable.pending !== null) return;
        let geographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = geographicMapInterface!.getGeographicMapCellPositionFactory(); if (JThrowable.pending !== null) return;
        let allBinaryTiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        let totalColumns: i32 = allBinaryTiledLayer!.getColumns(); if (JThrowable.pending !== null) return;
        let totalRows: i32 = allBinaryTiledLayer!.getRows(); if (JThrowable.pending !== null) return;
        for (let column: i32 = 0; column < totalColumns; column++) {
            for (let row: i32 = 0; row < totalRows; row++) {
                this.buildPathFindingNodesForCellPosition(geographicMapInterface, pathFindingInfo, mapArray, geographicMapCellPositionFactory!.getAt(column, row)); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

