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
// package org.allbinary.media.graphics.geography.map.topview
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.GeographicMapCellTypeFactory
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellType
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.HashtableUtil

@global export class BasicTopViewGeographicMapCellTypeFactory extends GeographicMapCellTypeFactory {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.topview.BasicTopViewGeographicMapCellTypeFactory";
    }
    BLOCK_CELL_TYPE: BasicTopViewGeographicMapCellType | null = null;
    OFF_MAP_CELL_TYPE: BasicTopViewGeographicMapCellType | null = null;
    FLOOR_CELL_TYPE: BasicTopViewGeographicMapCellType | null = null;
    DOOR_CELL_TYPE: BasicTopViewGeographicMapCellType | null = null;
    STAIRS_UP_CELL_TYPE: BasicTopViewGeographicMapCellType | null = null;
    STAIRS_DOWN_CELL_TYPE: BasicTopViewGeographicMapCellType | null = null;
    OTHER_CELL_TYPE: BasicTopViewGeographicMapCellType | null = null;
    maxTileId: i32 = 0;

    jfields_BasicTopViewGeographicMapCellTypeFactory(): void {
    
    
    
    
    
    
    
    
    }
    

    jinit_BasicTopViewGeographicMapCellTypeFactory_2(tileTypeToTileIdsMap: ABHashtable | null, maxTileId: i32): BasicTopViewGeographicMapCellTypeFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_GeographicMapCellTypeFactory_0();
        this.jfields_BasicTopViewGeographicMapCellTypeFactory();
        let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return this;
        this.logUtil!.putF(commonStrings!.START, this, commonStrings!.CONSTRUCTOR); if (JThrowable.pending !== null) return this;
        this.maxTileId = maxTileId;
        let basicTopViewGeographicMapStrings: BasicTopViewGeographicMapStrings | null = BasicTopViewGeographicMapStrings.getInstance(); if (JThrowable.pending !== null) return this;
        let geographicMapCellTypeFactory: GeographicMapCellTypeFactory | null = GeographicMapCellTypeFactory.getInstance(); if (JThrowable.pending !== null) return this;
        let geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null = geographicMapCellTypeFactory!.getGeographicMapCellTypeArray(); if (JThrowable.pending !== null) return this;
        let type: i32 = 0;
        if (JArrays.get(geographicMapCellTypeArray, type) == null) { if (JThrowable.pending !== null) return this;
            new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4(jnp<CommonStrings | null>(CommonStrings.getInstance()).UNKNOWN, type, 999, 0); if (JThrowable.pending !== null) return this;
        } else { if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        let BLOCK_CELL_TYPE: BasicTopViewGeographicMapCellType | null = BasicTopViewGeographicMapCellType.createType(basicTopViewGeographicMapStrings!.DEFAULT, 1, 1); if (JThrowable.pending !== null) return this;
        let OFF_MAP_CELL_TYPE: BasicTopViewGeographicMapCellType | null = BLOCK_CELL_TYPE;
        let FLOOR_CELL_TYPE: BasicTopViewGeographicMapCellType | null = BLOCK_CELL_TYPE;
        let DOOR_CELL_TYPE: BasicTopViewGeographicMapCellType | null = BLOCK_CELL_TYPE;
        let STAIRS_UP_CELL_TYPE: BasicTopViewGeographicMapCellType | null = BLOCK_CELL_TYPE;
        let STAIRS_DOWN_CELL_TYPE: BasicTopViewGeographicMapCellType | null = BLOCK_CELL_TYPE;
        let OTHER_CELL_TYPE: BasicTopViewGeographicMapCellType | null = BLOCK_CELL_TYPE;
        let keyArray: StaticArray<Object | null> | null = jnp<HashtableUtil | null>(HashtableUtil.getInstance()).getKeysAsArray(tileTypeToTileIdsMap); if (JThrowable.pending !== null) return this;
        let size: i32 = keyArray!.length;
        let idsWithTypeList: BasicArrayList | null = null;
        let key: string | null = null;
        let basicPlatormGeographicMapCellType: BasicTopViewGeographicMapCellType | null = null;
        for (let index: i32 = 0; index < size; index++) {
            key = changetype<string | null>(JArrays.get(keyArray, index)); if (JThrowable.pending !== null) return this;
            { const jt = changetype<BasicArrayList | null>(tileTypeToTileIdsMap!.get(key)); if (JThrowable.pending !== null) return this; idsWithTypeList = jt; }; if (JThrowable.pending !== null) return this;
            if (JString.equals1(key, basicTopViewGeographicMapStrings!.WALL)) { if (JThrowable.pending !== null) return this;
                { const jt = new BasicTopViewGeographicMapCellType().jinit_BasicTopViewGeographicMapCellType_3(basicTopViewGeographicMapStrings!.WALL, idsWithTypeList, 1000); if (JThrowable.pending !== null) return this; basicPlatormGeographicMapCellType = jt; }; if (JThrowable.pending !== null) return this;
                BLOCK_CELL_TYPE = basicPlatormGeographicMapCellType;
            } else { if (JThrowable.pending !== null) return this; if (JString.equals1(key, basicTopViewGeographicMapStrings!.OFF_MAP)) { if (JThrowable.pending !== null) return this;
                { const jt = new BasicTopViewGeographicMapCellType().jinit_BasicTopViewGeographicMapCellType_3(basicTopViewGeographicMapStrings!.OFF_MAP, idsWithTypeList, 1001); if (JThrowable.pending !== null) return this; basicPlatormGeographicMapCellType = jt; }; if (JThrowable.pending !== null) return this;
                OFF_MAP_CELL_TYPE = basicPlatormGeographicMapCellType;
            } else { if (JThrowable.pending !== null) return this; if (JString.equals1(key, basicTopViewGeographicMapStrings!.FLOOR)) { if (JThrowable.pending !== null) return this;
                { const jt = new BasicTopViewGeographicMapCellType().jinit_BasicTopViewGeographicMapCellType_3(basicTopViewGeographicMapStrings!.FLOOR, idsWithTypeList, 1); if (JThrowable.pending !== null) return this; basicPlatormGeographicMapCellType = jt; }; if (JThrowable.pending !== null) return this;
                FLOOR_CELL_TYPE = basicPlatormGeographicMapCellType;
            } else { if (JThrowable.pending !== null) return this; if (JString.equals1(key, basicTopViewGeographicMapStrings!.DOOR)) { if (JThrowable.pending !== null) return this;
                { const jt = new BasicTopViewGeographicMapCellType().jinit_BasicTopViewGeographicMapCellType_3(basicTopViewGeographicMapStrings!.DOOR, idsWithTypeList, 1); if (JThrowable.pending !== null) return this; basicPlatormGeographicMapCellType = jt; }; if (JThrowable.pending !== null) return this;
                DOOR_CELL_TYPE = basicPlatormGeographicMapCellType;
            } else { if (JThrowable.pending !== null) return this; if (JString.equals1(key, basicTopViewGeographicMapStrings!.STAIRS_UP)) { if (JThrowable.pending !== null) return this;
                { const jt = new BasicTopViewGeographicMapCellType().jinit_BasicTopViewGeographicMapCellType_3(basicTopViewGeographicMapStrings!.STAIRS_UP, idsWithTypeList, 1); if (JThrowable.pending !== null) return this; basicPlatormGeographicMapCellType = jt; }; if (JThrowable.pending !== null) return this;
                STAIRS_UP_CELL_TYPE = basicPlatormGeographicMapCellType;
            } else { if (JThrowable.pending !== null) return this; if (JString.equals1(key, basicTopViewGeographicMapStrings!.STAIRS_DOWN)) { if (JThrowable.pending !== null) return this;
                { const jt = new BasicTopViewGeographicMapCellType().jinit_BasicTopViewGeographicMapCellType_3(basicTopViewGeographicMapStrings!.STAIRS_DOWN, idsWithTypeList, 1); if (JThrowable.pending !== null) return this; basicPlatormGeographicMapCellType = jt; }; if (JThrowable.pending !== null) return this;
                STAIRS_DOWN_CELL_TYPE = basicPlatormGeographicMapCellType;
            } else { if (JThrowable.pending !== null) return this; if (JString.equals1(key, basicTopViewGeographicMapStrings!.OTHER)) { if (JThrowable.pending !== null) return this;
                { const jt = new BasicTopViewGeographicMapCellType().jinit_BasicTopViewGeographicMapCellType_3(basicTopViewGeographicMapStrings!.OTHER, idsWithTypeList, 1); if (JThrowable.pending !== null) return this; basicPlatormGeographicMapCellType = jt; }; if (JThrowable.pending !== null) return this;
                OTHER_CELL_TYPE = basicPlatormGeographicMapCellType;
            } } } } } } } if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        this.BLOCK_CELL_TYPE = BLOCK_CELL_TYPE;
        this.OFF_MAP_CELL_TYPE = OFF_MAP_CELL_TYPE;
        this.FLOOR_CELL_TYPE = FLOOR_CELL_TYPE;
        this.DOOR_CELL_TYPE = DOOR_CELL_TYPE;
        this.STAIRS_UP_CELL_TYPE = STAIRS_UP_CELL_TYPE;
        this.STAIRS_DOWN_CELL_TYPE = STAIRS_DOWN_CELL_TYPE;
        this.OTHER_CELL_TYPE = OTHER_CELL_TYPE;
        type = this.maxTileId - 1;
        if (JArrays.get(geographicMapCellTypeArray, type) == null) { if (JThrowable.pending !== null) return this;
            new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4(commonStrings!.START, type, 1, 0); if (JThrowable.pending !== null) return this;
        } else { if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        type = this.maxTileId - 2;
        if (JArrays.get(geographicMapCellTypeArray, type) == null) { if (JThrowable.pending !== null) return this;
            new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4(commonStrings!.START, type, 1, 0); if (JThrowable.pending !== null) return this;
        } else { if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getStartType(): i32 {
        return this.maxTileId - 1;
    }
    

    getEndType(): i32 {
        return this.maxTileId - 2;
    }
    

    getEmptyType(): i32 {
        if (JThrowable.pending !== null) return 0;
        return JArrays.get(this.FLOOR_CELL_TYPE!.getTypes(), 0);
    }
    

    isPath(cellType: GeographicMapCellType | null): bool {
        if (JThrowable.pending !== null) return false;
        if (this.FLOOR_CELL_TYPE!.isType(cellType)) { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        return JObject.jtoString(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append("key: WALL/BLOCK_CELL_TYPE: ")).append(JObject.jtoString(this.BLOCK_CELL_TYPE))).append("key: FLOOR_CELL_TYPE: ")).append(JObject.jtoString(this.FLOOR_CELL_TYPE))).append("key: OTHER_CELL_TYPE: ")).append(JObject.jtoString(this.OTHER_CELL_TYPE))).append("key: OFF_MAP_CELL_TYPE: ")).append(JObject.jtoString(this.OFF_MAP_CELL_TYPE))).append("key: DOOR_CELL_TYPE: ")).append(JObject.jtoString(this.DOOR_CELL_TYPE))).append("key: STAIRS_DOWN_CELL_TYPE: ")).append(JObject.jtoString(this.STAIRS_DOWN_CELL_TYPE))).append("key: STAIRS_UP_CELL_TYPE: ")).append(JObject.jtoString(this.STAIRS_UP_CELL_TYPE)));
    }
}

