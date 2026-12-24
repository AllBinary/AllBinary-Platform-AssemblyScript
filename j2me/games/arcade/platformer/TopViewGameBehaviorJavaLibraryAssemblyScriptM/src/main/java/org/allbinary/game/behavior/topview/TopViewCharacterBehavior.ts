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
// package org.allbinary.game.behavior.topview
// import org.allbinary.direction.Direction
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.topview.BasicTopViewGeographicMapCellTypeFactory

@global export class TopViewCharacterBehavior extends JObject {

    jclassName(): string {
        return "org.allbinary.game.behavior.topview.TopViewCharacterBehavior";
    }

    jinit_TopViewCharacterBehavior_0(): TopViewCharacterBehavior {
        super.jinit_JObject_0();
        return this;
    }
    

    terrainEvent(layer: AllBinaryLayer | null, direction: Direction | null, x: i32, y: i32, geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellPosition: GeographicMapCellPosition | null): void {
    }
    

    terrainMove(layer: AllBinaryLayer | null, geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, x: i32, y: i32): void {
    }
    

    hasSolidBlock(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null): bool {
        if (JThrowable.pending !== null) return false;
        let size: i32 = geographicMapInterfaceArray!.length;
        let basicTopViewGeographicMapCellTypeFactory: BasicTopViewGeographicMapCellTypeFactory | null = null;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = changetype<BasicTopViewGeographicMapCellTypeFactory | null>(jnp(JArrays.get(geographicMapInterfaceArray, index)).getGeographicMapCellTypeFactory()); if (JThrowable.pending !== null) return false; basicTopViewGeographicMapCellTypeFactory = jt; }; if (JThrowable.pending !== null) return false;
            if (basicTopViewGeographicMapCellTypeFactory!.BLOCK_CELL_TYPE!.isType(JArrays.get(geographicMapCellTypeArray, index))) { if (JThrowable.pending !== null) return false;
                return true;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
}

