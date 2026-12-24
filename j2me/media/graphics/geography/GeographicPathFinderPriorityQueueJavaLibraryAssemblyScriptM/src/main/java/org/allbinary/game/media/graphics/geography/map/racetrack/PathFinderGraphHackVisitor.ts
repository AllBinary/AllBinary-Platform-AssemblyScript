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
// import org.allbinary.util.BasicArrayList
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap

//1.4.2
@global export class PathFinderGraphHackVisitor extends BasePathFinderGraphVisitor {

    jclassName(): string {
        return "org.allbinary.game.media.graphics.geography.map.racetrack.PathFinderGraphHackVisitor";
    }
    

    jinit_PathFinderGraphHackVisitor_4(geographicMapInterface: BasicGeographicMap | null, edgeMinimum: i32, minPathWeight: i32, maxPathWeight: i32): PathFinderGraphHackVisitor {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasePathFinderGraphVisitor_4(geographicMapInterface, edgeMinimum, minPathWeight, maxPathWeight);
        return this;
    }
    

    visit(graph: Object | null, startPathFindingNodeList: BasicArrayList | null, endPathFindingNodeList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        this.fixStart(graph, startPathFindingNodeList); if (JThrowable.pending !== null) return;
        this.fixEnd(graph, endPathFindingNodeList); if (JThrowable.pending !== null) return;
        this.fixOverPassEdges(graph); if (JThrowable.pending !== null) return;
    }
    

    fixStart(graph: Object | null, startPathFindingNodeList: BasicArrayList | null): void {
    }
    

    fixEnd(graph: Object | null, endPathFindingNodeList: BasicArrayList | null): void {
    }
    

    fixOverPassEdges(graph: Object | null): void {
    }
    

    fixPath(startPathFindingNodeList: BasicArrayList | null, endPathFindingNodeList: BasicArrayList | null, pathList: BasicArrayList | null): void {
    }
    

    removeOverPassEdges(pathList: BasicArrayList | null): void {
    }
    

    isValid(graphPath: Object | null): bool {
        return false;
    }
}

