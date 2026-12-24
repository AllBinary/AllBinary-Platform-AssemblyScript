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
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.pathfinding.PathFinderGraphVisitorBase
// import org.allbinary.media.graphics.geography.pathfinding.PathFindingNode
// import org.allbinary.util.BasicArrayList

//1.4.2
@global export class BasePathFinderGraphVisitor extends PathFinderGraphVisitorBase {

    jclassName(): string {
        return "org.allbinary.game.media.graphics.geography.map.racetrack.BasePathFinderGraphVisitor";
    }
    geographicMapInterface: BasicGeographicMap | null = null;
    edgeMinimum: i32 = 0;
    minPathWeight: i32 = 0;
    maxPathWeight: i32 = 0;

    jfields_BasePathFinderGraphVisitor(): void {
    
    
    
    
    }
    

    jinit_BasePathFinderGraphVisitor_4(geographicMapInterface: BasicGeographicMap | null, edgeMinimum: i32, minPathWeight: i32, maxPathWeight: i32): BasePathFinderGraphVisitor {
        if (JThrowable.pending !== null) return this;
        super.jinit_PathFinderGraphVisitorBase_0();
        this.jfields_BasePathFinderGraphVisitor();
        this.geographicMapInterface = geographicMapInterface;
        this.edgeMinimum = edgeMinimum;
        this.minPathWeight = minPathWeight;
        this.maxPathWeight = maxPathWeight;
        return this;
    }
    

    visit(graph: Object | null, startPathFindingNodeList: BasicArrayList | null, endPathFindingNodeList: BasicArrayList | null): void {
    }
    

    fixPath(startPathFindingNodeList: BasicArrayList | null, endPathFindingNodeList: BasicArrayList | null, pathList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let startPathFindingNode: PathFindingNode | null = null;
        for (let index: i32 = startPathFindingNodeList!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            { const jt = changetype<PathFindingNode | null>(startPathFindingNodeList!.get(index)); if (JThrowable.pending !== null) return; startPathFindingNode = jt; }; if (JThrowable.pending !== null) return;
            pathList!.remove(startPathFindingNode!.geographicMapCellPosition); if (JThrowable.pending !== null) return;
            pathList!.addAt(0, startPathFindingNode!.geographicMapCellPosition); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    isValid(graphPath: Object | null): bool {
        return false;
    }
    

    getInvalidReason(graphPath: Object | null): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
}

