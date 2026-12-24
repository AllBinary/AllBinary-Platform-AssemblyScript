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
// package org.allbinary.media.graphics.geography.map.platform
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListS

@global export class BasicPlatormGeographicMapCellType extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.platform.BasicPlatormGeographicMapCellType";
    }
    types: StaticArray<i32> | null = null;

    jfields_BasicPlatormGeographicMapCellType(): void {
    
    }
    

    static createType(type: i32): BasicPlatormGeographicMapCellType | null {
        if (JThrowable.pending !== null) return null;
        let types: BasicArrayList | null = new BasicArrayListS().jinit_BasicArrayListS_1(1); if (JThrowable.pending !== null) return null;
        types!.add(jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(type)); if (JThrowable.pending !== null) return null;
        let basicPlatormGeographicMapCellType: BasicPlatormGeographicMapCellType | null = new BasicPlatormGeographicMapCellType().jinit_BasicPlatormGeographicMapCellType_1(types); if (JThrowable.pending !== null) return null;
        return basicPlatormGeographicMapCellType;
    }
    

    jinit_BasicPlatormGeographicMapCellType_1(types: BasicArrayList | null): BasicPlatormGeographicMapCellType {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BasicPlatormGeographicMapCellType();
        let size: i32 = types!.size(); if (JThrowable.pending !== null) return this;
        let typeArray: StaticArray<i32> | null = new StaticArray<i32>(size);
        let typeAsInteger: JInteger | null = null;
        let type: i32 = 0;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = (changetype<JInteger | null>(types!.get(index))); if (JThrowable.pending !== null) return this; typeAsInteger = jt; }; if (JThrowable.pending !== null) return this;
            { const jt = typeAsInteger!.intValue(); if (JThrowable.pending !== null) return this; type = jt; }; if (JThrowable.pending !== null) return this;
            new GeographicMapCellType().jinit_GeographicMapCellType_2(type, 0); if (JThrowable.pending !== null) return this;
            JArrays.put(typeArray, index, type); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        this.types = typeArray;
        return this;
    }
    

    isType(type: GeographicMapCellType | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.hasType(type!.getType());
    }
    

    hasType(type: i32): bool {
        if (JThrowable.pending !== null) return false;
        let size: i32 = this.types!.length;
        for (let index: i32 = 0; index < size; index++) {
            if (JArrays.get(this.types, index) == type) { if (JThrowable.pending !== null) return false;
                return true;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
}

