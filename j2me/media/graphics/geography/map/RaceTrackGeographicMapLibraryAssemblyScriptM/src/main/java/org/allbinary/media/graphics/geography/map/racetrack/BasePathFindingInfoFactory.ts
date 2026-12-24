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
// package org.allbinary.media.graphics.geography.map.racetrack
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellTypeFactory
// import org.allbinary.media.graphics.geography.pathfinding.PathFindingInfo
// import org.allbinary.media.graphics.geography.pathfinding.PathFindingNode
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionFactoryInitVisitorInterface
// import org.allbinary.string.CommonSeps

@global export class BasePathFindingInfoFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.BasePathFindingInfoFactory";
    }
    logUtil: LogUtil | null = null;

    jfields_BasePathFindingInfoFactory(): void {
    this.logUtil = LogUtil.getInstance();
    }

    jinit_BasePathFindingInfoFactory_0(): BasePathFindingInfoFactory {
        super.jinit_JObject_0();
        this.jfields_BasePathFindingInfoFactory();
        return this;
    }
    

    init(geographicMapInterface: BasicGeographicMap | null, pathFindingInfo: PathFindingInfo | null, mapArray: StaticArray<StaticArray<i32> | null> | null): void {
        if (JThrowable.pending !== null) return;
        /* Java local class RaceTrackGeographicMapCellPositionFactoryInitVisitor: hoisted after its class */
        jnp<BasicGeographicMapCellPositionFactory | null>(geographicMapInterface!.getGeographicMapCellPositionFactory()).visit(new RaceTrackGeographicMapCellPositionFactoryInitVisitor().jwithOuter_RaceTrackGeographicMapCellPositionFactoryInitVisitor(this).jinit_RaceTrackGeographicMapCellPositionFactoryInitVisitor_4(this, geographicMapInterface, pathFindingInfo, mapArray)); if (JThrowable.pending !== null) return;
    }
    

    addStartPathFindingNode(pathFindingInfo: PathFindingInfo | null, startGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        pathFindingInfo!.addStartPathFindingNode(new PathFindingNode().jinit_PathFindingNode_2(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT, startGeographicMapCellPosition)); if (JThrowable.pending !== null) return;
    }
    

    addEndPathFindingNode(pathFindingInfo: PathFindingInfo | null, endGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        pathFindingInfo!.addEndPathFindingNode(new PathFindingNode().jinit_PathFindingNode_2(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT, endGeographicMapCellPosition)); if (JThrowable.pending !== null) return;
    }
    

    getInstancePathFindingInfo(geographicMapInterface: BasicGeographicMap | null, graphArray: StaticArray<StaticArray<i32> | null> | null): PathFindingInfo | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
}

@global export class RaceTrackGeographicMapCellPositionFactoryInitVisitor extends JObject implements GeographicMapCellPositionFactoryInitVisitorInterface {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellPositionFactoryInitVisitor";
    }
    jouter_RaceTrackGeographicMapCellPositionFactoryInitVisitor: BasePathFindingInfoFactory | null = null;
    jwithOuter_RaceTrackGeographicMapCellPositionFactoryInitVisitor(outer: BasePathFindingInfoFactory | null): RaceTrackGeographicMapCellPositionFactoryInitVisitor {
        this.jouter_RaceTrackGeographicMapCellPositionFactoryInitVisitor = outer;
        return this;
    }
    startLineId: i32 = 0;
    finishLineId: i32 = 0;
    pathFindingInfoFactory: BasePathFindingInfoFactory | null = null;
    geographicMapInterface: BasicGeographicMap | null = null;
    pathFindingInfo: PathFindingInfo | null = null;
    mapArray: StaticArray<StaticArray<i32> | null> | null = null;

    jfields_RaceTrackGeographicMapCellPositionFactoryInitVisitor(): void {
            
            
            
            
            
            
    }
            

            jinit_RaceTrackGeographicMapCellPositionFactoryInitVisitor_4(pathFindingInfoFactory: BasePathFindingInfoFactory | null, geographicMapInterface: BasicGeographicMap | null, pathFindingInfo: PathFindingInfo | null, mapArray: StaticArray<StaticArray<i32> | null> | null): RaceTrackGeographicMapCellPositionFactoryInitVisitor {
                if (JThrowable.pending !== null) return this;
                super.jinit_JObject_0();
                this.jfields_RaceTrackGeographicMapCellPositionFactoryInitVisitor();
                this.pathFindingInfoFactory = pathFindingInfoFactory;
                this.geographicMapInterface = geographicMapInterface;
                this.pathFindingInfo = pathFindingInfo;
                this.mapArray = mapArray;
                let raceTrackGeographicMapCellTypeFactory: GeographicMapCellTypeFactory | null = geographicMapInterface!.getGeographicMapCellTypeFactory(); if (JThrowable.pending !== null) return this;
                { const jt = raceTrackGeographicMapCellTypeFactory!.getStartType(); if (JThrowable.pending !== null) return this; this.startLineId = jt; }; if (JThrowable.pending !== null) return this;
                { const jt = raceTrackGeographicMapCellTypeFactory!.getEndType(); if (JThrowable.pending !== null) return this; this.finishLineId = jt; }; if (JThrowable.pending !== null) return this;
                return this;
            }
            

            visit(tiledLayer: AllBinaryTiledLayer | null, cellPosition: GeographicMapCellPosition | null): void {
                if (JThrowable.pending !== null) return;
                let row: i32 = cellPosition!.getRow(); if (JThrowable.pending !== null) return;
                let column: i32 = cellPosition!.getColumn(); if (JThrowable.pending !== null) return;
                do {
                    let cellTypeId: i32 = JArrays.getn(JArrays.getn(this.mapArray, row), column); if (JThrowable.pending !== null) break;
                    let geographicCellType: i32 = jnn(this.geographicMapInterface).getCellTypeFromMapCellTypeInt(cellTypeId); if (JThrowable.pending !== null) break;
                    if (geographicCellType == this.startLineId) {
                        jnn(this.pathFindingInfoFactory).addStartPathFindingNode(this.pathFindingInfo, cellPosition); if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                    if (geographicCellType == this.finishLineId) {
                        if (geographicCellType == this.startLineId) {
                            { const jarg1 = this.pathFindingInfo; const jarg2 = jnn(jnn(this.geographicMapInterface).getGeographicMapCellPositionFactoryInterface()).getInstance7(this.geographicMapInterface, jnn(cellPosition).getColumn(), jnn(cellPosition).getRow(), jnn(tiledLayer).getColumns(), jnn(tiledLayer).getRows(), jnn(tiledLayer).getCellWidth(), jnn(tiledLayer).getCellHeight()); if (JThrowable.pending !== null) break; jnn(this.pathFindingInfoFactory).addEndPathFindingNode(jarg1, jarg2); } if (JThrowable.pending !== null) break;
                        } else {
                            jnn(this.pathFindingInfoFactory).addEndPathFindingNode(this.pathFindingInfo, cellPosition); if (JThrowable.pending !== null) break;
                        } if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                    let raceTrackGeographicMapCellTypeFactory: GeographicMapCellTypeFactory | null = jnn(this.geographicMapInterface).getGeographicMapCellTypeFactory(); if (JThrowable.pending !== null) break;
                    let geographicMapCellTypeFactory: GeographicMapCellTypeFactory | null = GeographicMapCellTypeFactory.getInstance(); if (JThrowable.pending !== null) break;
                    if (jnn(raceTrackGeographicMapCellTypeFactory).isPath(jnn(geographicMapCellTypeFactory).get(geographicCellType))) { if (JThrowable.pending !== null) break;
                        jnn(RaceTrackRoadsGeographicMapCellHistoryFactory.getInstance()).track(cellPosition); if (JThrowable.pending !== null) break;
                    } else { if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                    let e: JException | null = changetype<JException | null>(JThrowable.take());
                    let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return;
                    this.pathFindingInfoFactory!.logUtil!.put(JObject.jtoString(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(commonSeps!.BRACKET_OPEN)).appendint(row)).append(commonSeps!.BRACKET_CLOSE)).append(commonSeps!.BRACKET_OPEN)).appendint(column)).append("] in [")).appendint(this.mapArray!.length)).append(commonSeps!.BRACKET_CLOSE)).append(commonSeps!.BRACKET_OPEN)).appendint(JArrays.lenp(JArrays.get(this.mapArray, 0)))).append(commonSeps!.BRACKET_CLOSE)), this, "visit", e); if (JThrowable.pending !== null) return;
                    { JThrowable.raise(e); return; }
                } if (JThrowable.pending !== null) return;
            }
}

