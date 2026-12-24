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
// package org.allbinary.media.graphics.geography.map.platform
// import java.util.Enumeration
// import org.allbinary.string.CommonStrings
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.GeographicMapCellTypeFactory
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.EnumerationUtil

@global export class BasicPlatormGeographicMapCellTypeFactory extends GeographicMapCellTypeFactory {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.platform.BasicPlatormGeographicMapCellTypeFactory";
    }
    enumerationUtil: EnumerationUtil | null = null;
    BLOCK_CELL_TYPE: BasicPlatormGeographicMapCellType | null = null;
    JUMP_THRU_CELL_TYPE: BasicPlatormGeographicMapCellType | null = null;
    LADDER_CELL_TYPE: BasicPlatormGeographicMapCellType | null = null;
    maxTileId: i32 = 0;

    jfields_BasicPlatormGeographicMapCellTypeFactory(): void {
    this.enumerationUtil = EnumerationUtil.getInstance();
    
    
    
    
    }
    

    jinit_BasicPlatormGeographicMapCellTypeFactory_2(tileTypeToTileIdsMap: ABHashtable | null, maxTileId: i32): BasicPlatormGeographicMapCellTypeFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_GeographicMapCellTypeFactory_0();
        this.jfields_BasicPlatormGeographicMapCellTypeFactory();
        let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return this;
        this.logUtil!.putF(commonStrings!.START, this, commonStrings!.INIT); if (JThrowable.pending !== null) return this;
        this.maxTileId = maxTileId;
        new GeographicMapCellType().jinit_GeographicMapCellType_2(0, 0); if (JThrowable.pending !== null) return this;
        let BLOCK_CELL_TYPE: BasicPlatormGeographicMapCellType | null = BasicPlatormGeographicMapCellType.createType(1); if (JThrowable.pending !== null) return this;
        let JUMP_THRU_CELL_TYPE: BasicPlatormGeographicMapCellType | null = BLOCK_CELL_TYPE;
        let LADDER_CELL_TYPE: BasicPlatormGeographicMapCellType | null = BLOCK_CELL_TYPE;
        let PLATFORM: string | null = "Platform";
        let JUMP_TRHU: string | null = "JumpThru";
        let LADDER: string | null = "Ladder";
        let enumeration: JEnumeration | null = changetype<JEnumeration | null>(tileTypeToTileIdsMap!.keys()); if (JThrowable.pending !== null) return this;
        let idsWithTypeList: BasicArrayList | null = null;
        let key: string | null = null;
        let basicPlatormGeographicMapCellType: BasicPlatormGeographicMapCellType | null = null;
        while ((this.enumerationUtil!.hasMoreElements(enumeration)) && JThrowable.pending === null) {
            { const jt = changetype<string | null>(this.enumerationUtil!.nextElement(enumeration)); if (JThrowable.pending !== null) return this; key = jt; }; if (JThrowable.pending !== null) return this;
            this.logUtil!.putF(key, this, commonStrings!.INIT); if (JThrowable.pending !== null) return this;
            { const jt = changetype<BasicArrayList | null>(tileTypeToTileIdsMap!.get(key)); if (JThrowable.pending !== null) return this; idsWithTypeList = jt; }; if (JThrowable.pending !== null) return this;
            { const jt = new BasicPlatormGeographicMapCellType().jinit_BasicPlatormGeographicMapCellType_1(idsWithTypeList); if (JThrowable.pending !== null) return this; basicPlatormGeographicMapCellType = jt; }; if (JThrowable.pending !== null) return this;
            if (JString.equals1(key, PLATFORM)) { if (JThrowable.pending !== null) return this;
                BLOCK_CELL_TYPE = basicPlatormGeographicMapCellType;
            } if (JThrowable.pending !== null) return this;
            if (JString.equals1(key, JUMP_TRHU)) { if (JThrowable.pending !== null) return this;
                JUMP_THRU_CELL_TYPE = basicPlatormGeographicMapCellType;
            } if (JThrowable.pending !== null) return this;
            if (JString.equals1(key, LADDER)) { if (JThrowable.pending !== null) return this;
                LADDER_CELL_TYPE = basicPlatormGeographicMapCellType;
            } if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        this.BLOCK_CELL_TYPE = BLOCK_CELL_TYPE;
        this.JUMP_THRU_CELL_TYPE = JUMP_THRU_CELL_TYPE;
        this.LADDER_CELL_TYPE = LADDER_CELL_TYPE;
        new GeographicMapCellType().jinit_GeographicMapCellType_2(this.maxTileId - 1, 0); if (JThrowable.pending !== null) return this;
        new GeographicMapCellType().jinit_GeographicMapCellType_2(this.maxTileId - 2, 0); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getStartType(): i32 {
        return this.maxTileId - 1;
    }
    

    getEndType(): i32 {
        return this.maxTileId - 2;
    }
    

    getEmptyType(): i32 {
        return 0;
    }
    

    isPath(cellType: GeographicMapCellType | null): bool {
        if (JThrowable.pending !== null) return false;
        if (cellType!.getType() == 0) { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
}

