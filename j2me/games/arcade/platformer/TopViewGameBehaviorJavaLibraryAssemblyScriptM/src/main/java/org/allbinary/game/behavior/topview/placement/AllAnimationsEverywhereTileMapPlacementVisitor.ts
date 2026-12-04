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
// import org.mapeditor.core.TiledMap

@global export class AllAnimationsEverywhereTileMapPlacementVisitor extends TileMapPlacementVisitor {

    jclassName(): string {
        return "org.allbinary.game.behavior.topview.placement.AllAnimationsEverywhereTileMapPlacementVisitor";
    }

    jinit_AllAnimationsEverywhereTileMapPlacementVisitor_0(): AllAnimationsEverywhereTileMapPlacementVisitor {
        super.jinit_TileMapPlacementVisitor_0();
        return this;
    }
    

    visit(lastMap: TiledMap | null, mapData: StaticArray<StaticArray<i32> | null> | null): void {
        let size: i32 = mapData!.length;
        let size2: i32 = mapData![0]!.length - 7;
        for (let index: i32 = 0; index < size; index++) {
            for (let index2: i32 = 0; index2 < size2; index2 += 7) {
                mapData![index]![index2] = 1;
                mapData![index]![index2 + 1] = 17;
                mapData![index]![index2 + 2] = 33;
                mapData![index]![index2 + 3] = 49;
                mapData![index]![index2 + 4] = 65;
                mapData![index]![index2 + 5] = 81;
                mapData![index]![index2 + 6] = 97;
            }
        }
    }
}

