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
// package org.allbinary.game.behavior.topview.placement
// import org.allbinary.game.rand.MyRandomFactory
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings
// import org.mapeditor.core.TileLayer
// import org.mapeditor.core.TiledMap

@global export class PropsTileMapPlacementVisitor extends TileMapPlacementVisitor {

    jclassName(): string {
        return "org.allbinary.game.behavior.topview.placement.PropsTileMapPlacementVisitor";
    }
    logUtil: LogUtil | null = null;
    randomFactory: MyRandomFactory | null = null;

    jfields_PropsTileMapPlacementVisitor(): void {
    this.logUtil = LogUtil.getInstance();
    this.randomFactory = MyRandomFactory.getInstance();
    }

    jinit_PropsTileMapPlacementVisitor_0(): PropsTileMapPlacementVisitor {
        super.jinit_TileMapPlacementVisitor_0();
        this.jfields_PropsTileMapPlacementVisitor();
        return this;
    }
    

    visit(lastMap: TiledMap | null, mapData: StaticArray<StaticArray<i32> | null> | null): void {
        let layerIndex: i32 = 0;
        let tileLayer: TileLayer | null = (changetype<TileLayer | null>(lastMap!.getLayer(layerIndex))); if (JThrowable.pending !== null) return;
        let mapArray: StaticArray<StaticArray<i32> | null> | null = tileLayer!.getMapArray(); if (JThrowable.pending !== null) return;
        let size: i32 = mapData!.length;
        let size2: i32 = mapData![0]!.length;
        for (let index: i32 = 0; index < size; index++) {
            for (let index2: i32 = 0; index2 < size2; index2++) {
                if (mapArray![index]![index2] == 14) {
                } else {
                    this.visit2(mapArray, mapData, index, index2); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
                if (index % 7 == 0) {
                    if (mapArray![index]![index2] == 19) {
                        let randomInt: i32 = this.randomFactory!.getAbsoluteNextIntAllowZero(3); if (JThrowable.pending !== null) return;
                        if (randomInt == 0) {
                            mapData![index]![index2] = 1;
                        } else if (randomInt == 1) {
                            mapData![index]![index2] = 81;
                        } else if (randomInt == 2) {
                            mapData![index]![index2] = 97;
                        }
                    } else if (mapArray![index]![index2] == 17) {
                        let randomInt: i32 = this.randomFactory!.getAbsoluteNextIntAllowZero(3); if (JThrowable.pending !== null) return;
                        if (randomInt == 0) {
                            mapData![index]![index2] = 17;
                        } else if (randomInt == 1) {
                            mapData![index]![index2] = 81;
                        } else if (randomInt == 2) {
                            mapData![index]![index2] = 97;
                        }
                    } if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
                if (index2 % 7 == 0) {
                    if (mapArray![index]![index2] == 34) {
                        let randomInt: i32 = this.randomFactory!.getAbsoluteNextIntAllowZero(4); if (JThrowable.pending !== null) return;
                        if (randomInt == 0) {
                            mapData![index]![index2] = 33;
                        } else if (randomInt == 1) {
                            mapData![index]![index2] = 65;
                        } else if (randomInt == 2) {
                            mapData![index]![index2] = 81;
                        } else if (randomInt == 3) {
                            mapData![index]![index2] = 97;
                        }
                    } if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    visit2(mapArray: StaticArray<StaticArray<i32> | null> | null, mapData: StaticArray<StaticArray<i32> | null> | null, index: i32, index2: i32): void {
        let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
        let countX: i32 = 0;
        let countY: i32 = 0;
        let index3: i32 = index - 1;
        for (let index4: i32 = index2 - 1; index4 > 0; index4--) {
            index3--;
            if (index3 < 0 || index4 < 0) {
                return;
            }
            if (mapArray![index3]![index4] != 14 || mapData![index3]![index4] != 0) {
                if (countX > 10 && countY > 10) {
                    for (let index5: i32 = index3 + 1; index5 < index - 1; index5++) {
                        for (let index6: i32 = index4 + 1; index6 < index2 - 1; index6++) {
                            if (mapArray![index5]![index6] != 14 || mapData![index5]![index6] != 0) {
                                return;
                            }
                        }
                    }
                    let x: i32 = index - (countX / 2);
                    let y: i32 = index2 - (countY / 2);
                    if (x >= 0 && y >= 0 && x < mapData!.length && y < mapData![0]!.length) {
                    }
                }
                return;
            }
            countY++;
            countX++;
        }
    }
}

