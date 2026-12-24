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
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.math.MathUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.BasicGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellType
// import org.allbinary.util.ABHashSet
// import org.allbinary.util.ABPriorityQueue
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.util.BasicArrayListUtil

@global export class PathFinder extends GeographicPathFinderBase {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.PathFinder";
    }
    logUtil: LogUtil | null = null;
    basicArrayListUtil: BasicArrayListUtil | null = null;
    mathUtil: MathUtil | null = null;
    openPriorityQueue: ABPriorityQueue | null = null;
    closedSet: ABHashSet | null = null;
    geographicMapInterface: Object | null = null;
    costArray: StaticArray<StaticArray<PathFindingNodeCost | null> | null> | null = null;

    jfields_PathFinder(): void {
    this.logUtil = LogUtil.getInstance();
    this.basicArrayListUtil = BasicArrayListUtil.getInstance();
    this.mathUtil = MathUtil.getInstance();
    this.openPriorityQueue = new ABPriorityQueue().jinit_ABPriorityQueue_0();
    this.closedSet = new ABHashSet().jinit_ABHashSet_0();
    this.geographicMapInterface = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    this.costArray = PathFindingNodeCost.NULL_PATH_FINDING_NODE_COST_ARRAY_ARRAY;
    }

    jinit_PathFinder_0(): PathFinder {
        super.jinit_GeographicPathFinderBase_0();
        this.jfields_PathFinder();
        return this;
    }
    

    init(geographicMapInterface: BasicGeographicMap | null): void {
        if (JThrowable.pending !== null) return;
        this.geographicMapInterface = geographicMapInterface;
        let tiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        { const jt = JArrays.new2<PathFindingNodeCost | null>(tiledLayer!.getColumns(), tiledLayer!.getRows()); if (JThrowable.pending !== null) return; this.costArray = jt; }; if (JThrowable.pending !== null) return;
        let basicGeographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = geographicMapInterface!.getGeographicMapCellPositionFactory(); if (JThrowable.pending !== null) return;
        let node: PathFindingNodeCost | null = null;
        let sizeX: i32 = this.costArray!.length;
        let sizeY: i32 = JArrays.lenp(JArrays.get(this.costArray, 0)); if (JThrowable.pending !== null) return;
        for (let column: i32 = 0; column < sizeX; column++) {
            for (let row: i32 = 0; row < sizeY; row++) {
                let geographicMapCellType: GeographicMapCellType | null = geographicMapInterface!.getCellTypeAt(basicGeographicMapCellPositionFactory!.getAt(column, row)); if (JThrowable.pending !== null) return;
                let raceTrackGeographicMapCellType: RaceTrackGeographicMapCellType | null = changetype<RaceTrackGeographicMapCellType | null>(geographicMapCellType);
                { const jt = new PathFindingNodeCost().jinit_PathFindingNodeCost_3(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT, basicGeographicMapCellPositionFactory!.getAt(column, row), new PathFindingNodeCostInfo().jinit_PathFindingNodeCostInfo_2((<i64>(raceTrackGeographicMapCellType!.getTravelCost())), (<i64>(-1)))); if (JThrowable.pending !== null) return; node = jt; }; if (JThrowable.pending !== null) return;
                JArrays.put(JArrays.get(this.costArray, column), row, node); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    searchTotalPath(startPathFindingNodeList: BasicArrayList | null, endPathFindingNodeList: BasicArrayList | null, totalPaths: i32): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        do {
            { const jrv = this.search(changetype<PathFindingNode | null>(jnn(startPathFindingNodeList).get(0)), changetype<PathFindingNode | null>(jnn(endPathFindingNodeList).get(0))); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, "search", e); if (JThrowable.pending !== null) return null;
            return this.basicArrayListUtil!.getImmutableInstance();
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    searchTotalPathN(startPathFindingNodeList: BasicArrayList | null, endPathFindingNodeList: BasicArrayList | null, totalPaths: i32, multipassState: MultipassState | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        if (multipassState!.step == 0) {
            multipassState!.step++;
        } else if (multipassState!.step == 1) {
            this.searchStart(changetype<PathFindingNode | null>(startPathFindingNodeList!.get(0)), changetype<PathFindingNode | null>(endPathFindingNodeList!.get(0)), multipassState); if (JThrowable.pending !== null) return null;
        } else if (multipassState!.step == 2) {
            return this.searchN(changetype<PathFindingNode | null>(startPathFindingNodeList!.get(0)), changetype<PathFindingNode | null>(endPathFindingNodeList!.get(0)), multipassState);
        } if (JThrowable.pending !== null) return null;
        return this.basicArrayListUtil!.getImmutableInstance();
    }
    

    search(startPathFindingNode: PathFindingNode | null, endPathFindingNode: PathFindingNode | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let list: BasicArrayList | null = this.findPath(startPathFindingNode!.geographicMapCellPosition, endPathFindingNode!.geographicMapCellPosition); if (JThrowable.pending !== null) return null;
        let pathList: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        pathList!.add(list); if (JThrowable.pending !== null) return null;
        return pathList;
    }
    

    searchStart(startPathFindingNode: PathFindingNode | null, endPathFindingNode: PathFindingNode | null, multipassState: MultipassState | null): void {
        if (JThrowable.pending !== null) return;
        this.findPathStart(startPathFindingNode!.geographicMapCellPosition, endPathFindingNode!.geographicMapCellPosition, multipassState); if (JThrowable.pending !== null) return;
    }
    

    searchN(startPathFindingNode: PathFindingNode | null, endPathFindingNode: PathFindingNode | null, multipassState: MultipassState | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let list: BasicArrayList | null = this.findPathEnd(startPathFindingNode!.geographicMapCellPosition, endPathFindingNode!.geographicMapCellPosition, multipassState); if (JThrowable.pending !== null) return null;
        if (list == null) {
            return this.basicArrayListUtil!.getImmutableInstance();
        } if (JThrowable.pending !== null) return null;
        let pathList: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        pathList!.add(list); if (JThrowable.pending !== null) return null;
        multipassState!.iteration = 0;
        multipassState!.step = 0;
        return pathList;
    }
    

    findPath(start: GeographicMapCellPosition | null, target: GeographicMapCellPosition | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        this.openPriorityQueue!.clear(); if (JThrowable.pending !== null) return null;
        this.closedSet!.clear(); if (JThrowable.pending !== null) return null;
        let discoveryCalculation: i64 = 0;
        let node: PathFindingNodeCost | null = null;
        let targetColumn: i32 = target!.getColumn(); if (JThrowable.pending !== null) return null;
        let targetRow: i32 = target!.getRow(); if (JThrowable.pending !== null) return null;
        let sizeX: i32 = this.costArray!.length;
        let sizeY: i32 = JArrays.lenp(JArrays.get(this.costArray, 0)); if (JThrowable.pending !== null) return null;
        for (let column: i32 = 0; column < sizeX; column++) {
            for (let row: i32 = 0; row < sizeY; row++) {
                { const jt = (<i64>(this.mathUtil!.abs(column - targetColumn))) + (<i64>(this.mathUtil!.abs(row - targetRow))); if (JThrowable.pending !== null) return null; discoveryCalculation = jt; }; if (JThrowable.pending !== null) return null;
                node = JArrays.get(JArrays.get(this.costArray, column), row); if (JThrowable.pending !== null) return null;
                node!.pathFindingNodeCostInfoP!.totalCostP = (<i64>0);
                node!.pathFindingNodeCostInfoP!.costToEndP = discoveryCalculation;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        let startNode: PathFindingNodeCost | null = JArrays.get(JArrays.get(this.costArray, start!.getColumn()), start!.getRow()); if (JThrowable.pending !== null) return null;
        this.openPriorityQueue!.add1(startNode); if (JThrowable.pending !== null) return null;
        let geographicMapInterface: BasicGeographicMap | null = changetype<BasicGeographicMap | null>(this.geographicMapInterface);
        let basicGeographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = geographicMapInterface!.getGeographicMapCellPositionFactory(); if (JThrowable.pending !== null) return null;
        let allBinaryTiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return null;
        let targetNode: PathFindingNodeCost | null = JArrays.get(JArrays.get(this.costArray, target!.getColumn()), target!.getRow()); if (JThrowable.pending !== null) return null;
        let current: PathFindingNodeCost | null = null;
        do {
            { const jt = this.openPriorityQueue!.poll(); if (JThrowable.pending !== null) return null; current = changetype<PathFindingNodeCost | null>(jt); }; if (JThrowable.pending !== null) return null;
            this.closedSet!.add1(current); if (JThrowable.pending !== null) return null;
            if (JObject.jequals(current, targetNode)) { if (JThrowable.pending !== null) return null;
                return this.extractPath(start, current);
            } if (JThrowable.pending !== null) return null;
            let neighbor: PathFindingNodeCost | null = null;
            let neighborInfo: PathFindingNodeCostInfo | null = null;
            let calculatedCost: i64 = 0;
            for (let column: i32 = current!.geographicMapCellPosition!.getColumn() - 1; (column < current!.geographicMapCellPosition!.getColumn() + 2) && JThrowable.pending === null; column++) {
                for (let row: i32 = current!.geographicMapCellPosition!.getRow() - 1; (row < current!.geographicMapCellPosition!.getRow() + 2) && JThrowable.pending === null; row++) {
                    if (column > 0 && row > 0 && column < allBinaryTiledLayer!.getColumns() && row < allBinaryTiledLayer!.getRows() && geographicMapInterface!.isOnMap(basicGeographicMapCellPositionFactory!.getAt(column, row))) { if (JThrowable.pending !== null) return null;
                        neighbor = JArrays.get(JArrays.get(this.costArray, column), row); if (JThrowable.pending !== null) return null;
                        if (this.closedSet!.contains(neighbor)) { if (JThrowable.pending !== null) return null;
                            continue;
                        } if (JThrowable.pending !== null) return null;
                        neighborInfo = neighbor!.pathFindingNodeCostInfoP;
                        calculatedCost = neighborInfo!.costToEndP + neighborInfo!.costFromStartP + current!.pathFindingNodeCostInfoP!.totalCostP;
                        if (calculatedCost < neighborInfo!.totalCostP || !this.openPriorityQueue!.contains(neighbor)) { if (JThrowable.pending !== null) return null;
                            neighborInfo!.totalCostP = calculatedCost;
                            neighbor!.parent = current;
                            if (!this.openPriorityQueue!.contains(neighbor)) { if (JThrowable.pending !== null) return null;
                                if (geographicMapInterface!.isOfFourDirections(current!.geographicMapCellPosition, neighbor!.geographicMapCellPosition)) { if (JThrowable.pending !== null) return null;
                                    this.openPriorityQueue!.add1(neighbor); if (JThrowable.pending !== null) return null;
                                } if (JThrowable.pending !== null) return null;
                            } if (JThrowable.pending !== null) return null;
                        } if (JThrowable.pending !== null) return null;
                    } if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } while ((!this.openPriorityQueue!.isEmpty()) && JThrowable.pending === null); if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    findPathStart(start: GeographicMapCellPosition | null, target: GeographicMapCellPosition | null, multipassState: MultipassState | null): void {
        if (JThrowable.pending !== null) return;
        this.openPriorityQueue!.clear(); if (JThrowable.pending !== null) return;
        this.closedSet!.clear(); if (JThrowable.pending !== null) return;
        let discoveryCalculation: i64 = 0;
        let node: PathFindingNodeCost | null = null;
        let targetColumn: i32 = target!.getColumn(); if (JThrowable.pending !== null) return;
        let targetRow: i32 = target!.getRow(); if (JThrowable.pending !== null) return;
        let sizeX: i32 = this.costArray!.length;
        let sizeY: i32 = JArrays.lenp(JArrays.get(this.costArray, 0)); if (JThrowable.pending !== null) return;
        for (let column: i32 = 0; column < sizeX; column++) {
            for (let row: i32 = 0; row < sizeY; row++) {
                { const jt = (<i64>(this.mathUtil!.abs(column - targetColumn))) + (<i64>(this.mathUtil!.abs(row - targetRow))); if (JThrowable.pending !== null) return; discoveryCalculation = jt; }; if (JThrowable.pending !== null) return;
                node = JArrays.get(JArrays.get(this.costArray, column), row); if (JThrowable.pending !== null) return;
                node!.pathFindingNodeCostInfoP!.totalCostP = (<i64>0);
                node!.pathFindingNodeCostInfoP!.costToEndP = discoveryCalculation;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        let startNode: PathFindingNodeCost | null = JArrays.get(JArrays.get(this.costArray, start!.getColumn()), start!.getRow()); if (JThrowable.pending !== null) return;
        this.openPriorityQueue!.add1(startNode); if (JThrowable.pending !== null) return;
        multipassState!.step++;
    }
    

    findPathEnd(start: GeographicMapCellPosition | null, target: GeographicMapCellPosition | null, multipassState: MultipassState | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let geographicMapInterface: BasicGeographicMap | null = changetype<BasicGeographicMap | null>(this.geographicMapInterface);
        let basicGeographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = geographicMapInterface!.getGeographicMapCellPositionFactory(); if (JThrowable.pending !== null) return null;
        let allBinaryTiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return null;
        let targetNode: PathFindingNodeCost | null = JArrays.get(JArrays.get(this.costArray, target!.getColumn()), target!.getRow()); if (JThrowable.pending !== null) return null;
        let current: PathFindingNodeCost | null = null;
        let total: i32 = 0;
        do {
            { const jt = this.openPriorityQueue!.poll(); if (JThrowable.pending !== null) return null; current = changetype<PathFindingNodeCost | null>(jt); }; if (JThrowable.pending !== null) return null;
            this.closedSet!.add1(current); if (JThrowable.pending !== null) return null;
            if (JObject.jequals(current, targetNode)) { if (JThrowable.pending !== null) return null;
                return this.extractPath(start, current);
            } if (JThrowable.pending !== null) return null;
            let neighbor: PathFindingNodeCost | null = null;
            let neighborInfo: PathFindingNodeCostInfo | null = null;
            let calculatedCost: i64 = 0;
            for (let column: i32 = current!.geographicMapCellPosition!.getColumn() - 1; (column < current!.geographicMapCellPosition!.getColumn() + 2) && JThrowable.pending === null; column++) {
                for (let row: i32 = current!.geographicMapCellPosition!.getRow() - 1; (row < current!.geographicMapCellPosition!.getRow() + 2) && JThrowable.pending === null; row++) {
                    if (column > 0 && row > 0 && column < allBinaryTiledLayer!.getColumns() && row < allBinaryTiledLayer!.getRows() && geographicMapInterface!.isOnMap(basicGeographicMapCellPositionFactory!.getAt(column, row))) { if (JThrowable.pending !== null) return null;
                        neighbor = JArrays.get(JArrays.get(this.costArray, column), row); if (JThrowable.pending !== null) return null;
                        if (this.closedSet!.contains(neighbor)) { if (JThrowable.pending !== null) return null;
                            continue;
                        } if (JThrowable.pending !== null) return null;
                        neighborInfo = neighbor!.pathFindingNodeCostInfoP;
                        calculatedCost = neighborInfo!.costToEndP + neighborInfo!.costFromStartP + current!.pathFindingNodeCostInfoP!.totalCostP;
                        if (calculatedCost < neighborInfo!.totalCostP || !this.openPriorityQueue!.contains(neighbor)) { if (JThrowable.pending !== null) return null;
                            neighborInfo!.totalCostP = calculatedCost;
                            neighbor!.parent = current;
                            if (!this.openPriorityQueue!.contains(neighbor)) { if (JThrowable.pending !== null) return null;
                                if (geographicMapInterface!.isOfFourDirections(current!.geographicMapCellPosition, neighbor!.geographicMapCellPosition)) { if (JThrowable.pending !== null) return null;
                                    this.openPriorityQueue!.add1(neighbor); if (JThrowable.pending !== null) return null;
                                } if (JThrowable.pending !== null) return null;
                            } if (JThrowable.pending !== null) return null;
                        } if (JThrowable.pending !== null) return null;
                    } if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
            total++;
            if (total > 10) {
                return this.basicArrayListUtil!.getImmutableInstance();
            } if (JThrowable.pending !== null) return null;
        } while ((!this.openPriorityQueue!.isEmpty()) && JThrowable.pending === null); if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    extractPath(start: GeographicMapCellPosition | null, current: PathFindingNodeCost | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let path: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        while ((current!.parent != jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT) && JThrowable.pending === null) {
            path!.add(current!.geographicMapCellPosition); if (JThrowable.pending !== null) return null;
            current = changetype<PathFindingNodeCost | null>(current!.parent);
        } if (JThrowable.pending !== null) return null;
        path!.add(start); if (JThrowable.pending !== null) return null;
        this.basicArrayListUtil!.reverse(path); if (JThrowable.pending !== null) return null;
        return path;
    }
}

