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
// package org.allbinary.media.graphics.geography.map

@global export class MultiGeographicMapBehavior extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.MultiGeographicMapBehavior";
    }

    jinit_MultiGeographicMapBehavior_0(): MultiGeographicMapBehavior {
        super.jinit_JObject_0();
        return this;
    }
    

    getCellTypeAt(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, geographicMapCellPosition: GeographicMapCellPosition | null): StaticArray<GeographicMapCellType | null> | null {
        if (JThrowable.pending !== null) return null;
        let size: i32 = geographicMapInterfaceArray!.length;
        let cellType: GeographicMapCellType | null = GeographicMapCellType.NULL_GEOGRAPHIC_MAP_CELL_TYPE;
        for (let index: i32 = size; --index >= 0; ) {
            { const jt = jnp(JArrays.get(geographicMapInterfaceArray, index)).getCellTypeAt(geographicMapCellPosition); if (JThrowable.pending !== null) return null; cellType = jt; }; if (JThrowable.pending !== null) return null;
            JArrays.put(geographicMapCellTypeArray, index, cellType); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return geographicMapCellTypeArray;
    }
}

