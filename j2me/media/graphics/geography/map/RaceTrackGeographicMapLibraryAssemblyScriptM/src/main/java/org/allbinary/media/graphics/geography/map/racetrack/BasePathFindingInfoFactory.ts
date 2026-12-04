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
        /* Java local class RaceTrackGeographicMapCellPositionFactoryInitVisitor: hoisted after its class */
        geographicMapInterface!.getGeographicMapCellPositionFactory()!.visit(new RaceTrackGeographicMapCellPositionFactoryInitVisitor().jwithOuter_RaceTrackGeographicMapCellPositionFactoryInitVisitor(this).jinit_RaceTrackGeographicMapCellPositionFactoryInitVisitor_4(this, geographicMapInterface, pathFindingInfo, mapArray)); if (JThrowable.pending !== null) return;
    }
    

    addStartPathFindingNode(pathFindingInfo: PathFindingInfo | null, startGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        pathFindingInfo!.addStartPathFindingNode(new PathFindingNode().jinit_PathFindingNode_2(NullUtil.getInstance()!.NULL_OBJECT, startGeographicMapCellPosition)); if (JThrowable.pending !== null) return;
    }
    

    addEndPathFindingNode(pathFindingInfo: PathFindingInfo | null, endGeographicMapCellPosition: GeographicMapCellPosition | null): void {
        pathFindingInfo!.addEndPathFindingNode(new PathFindingNode().jinit_PathFindingNode_2(NullUtil.getInstance()!.NULL_OBJECT, endGeographicMapCellPosition)); if (JThrowable.pending !== null) return;
    }
    

    getInstancePathFindingInfo(geographicMapInterface: BasicGeographicMap | null, graphArray: StaticArray<StaticArray<i32> | null> | null): PathFindingInfo | null {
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
                super.jinit_JObject_0();
                this.jfields_RaceTrackGeographicMapCellPositionFactoryInitVisitor();
                this.pathFindingInfoFactory = pathFindingInfoFactory;
                this.geographicMapInterface = geographicMapInterface;
                this.pathFindingInfo = pathFindingInfo;
                this.mapArray = mapArray;
                let raceTrackGeographicMapCellTypeFactory: GeographicMapCellTypeFactory | null = geographicMapInterface!.getGeographicMapCellTypeFactory(); if (JThrowable.pending !== null) return this;
                this.startLineId = raceTrackGeographicMapCellTypeFactory!.getStartType(); if (JThrowable.pending !== null) return this;
                this.finishLineId = raceTrackGeographicMapCellTypeFactory!.getEndType(); if (JThrowable.pending !== null) return this;
                return this;
            }
            

            visit(tiledLayer: AllBinaryTiledLayer | null, cellPosition: GeographicMapCellPosition | null): void {
                let row: i32 = cellPosition!.getRow(); if (JThrowable.pending !== null) return;
                let column: i32 = cellPosition!.getColumn(); if (JThrowable.pending !== null) return;
                do {
                    let cellTypeId: i32 = this.mapArray![row]![column];
                    let geographicCellType: i32 = this.geographicMapInterface!.getCellTypeFromMapCellTypeInt(cellTypeId); if (JThrowable.pending !== null) break;
                    if (geographicCellType == this.startLineId) {
                        this.pathFindingInfoFactory!.addStartPathFindingNode(this.pathFindingInfo, cellPosition); if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                    if (geographicCellType == this.finishLineId) {
                        if (geographicCellType == this.startLineId) {
                            this.pathFindingInfoFactory!.addEndPathFindingNode(this.pathFindingInfo, this.geographicMapInterface!.getGeographicMapCellPositionFactoryInterface()!.getInstance7(this.geographicMapInterface, cellPosition!.getColumn(), cellPosition!.getRow(), tiledLayer!.getColumns(), tiledLayer!.getRows(), tiledLayer!.getCellWidth(), tiledLayer!.getCellHeight())); if (JThrowable.pending !== null) break;
                        } else {
                            this.pathFindingInfoFactory!.addEndPathFindingNode(this.pathFindingInfo, cellPosition); if (JThrowable.pending !== null) break;
                        } if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                    let raceTrackGeographicMapCellTypeFactory: GeographicMapCellTypeFactory | null = this.geographicMapInterface!.getGeographicMapCellTypeFactory(); if (JThrowable.pending !== null) break;
                    let geographicMapCellTypeFactory: GeographicMapCellTypeFactory | null = GeographicMapCellTypeFactory.getInstance(); if (JThrowable.pending !== null) break;
                    if (raceTrackGeographicMapCellTypeFactory!.isPath(geographicMapCellTypeFactory!.get(geographicCellType))) {
                        RaceTrackRoadsGeographicMapCellHistoryFactory.getInstance()!.track(cellPosition); if (JThrowable.pending !== null) break;
                    } else {
                    } if (JThrowable.pending !== null) break;
                } while (false); if (JThrowable.pending != null) {
                    let e: JException | null = changetype<JException | null>(JThrowable.take());
                    let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return;
                    this.pathFindingInfoFactory!.logUtil!.put(JObject.jtoString(new StringMaker().jinit_StringMaker_0()!.append(commonSeps!.BRACKET_OPEN)!.appendint(row)!.append(commonSeps!.BRACKET_CLOSE)!.append(commonSeps!.BRACKET_OPEN)!.appendint(column)!.append("] in [")!.appendint(this.mapArray!.length)!.append(commonSeps!.BRACKET_CLOSE)!.append(commonSeps!.BRACKET_OPEN)!.appendint(this.mapArray![0]!.length)!.append(commonSeps!.BRACKET_CLOSE)), this, "visit", e); if (JThrowable.pending !== null) return;
                    { JThrowable.raise(e); return; }
                } if (JThrowable.pending !== null) return;
            }
}

